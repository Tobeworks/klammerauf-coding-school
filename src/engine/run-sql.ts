import type { Database, SqlJsStatic, SqlValue } from 'sql.js';
import { t } from '../lib/i18n';
import { MAX_STEPS, type Problem, type RawResult, type Request, type Step, type Val } from './types';

const MAX_ROWS = 20;

const val = (x: SqlValue): Val => {
  if (x === null) return { t: 'leer', v: 'NULL' };
  if (typeof x === 'number') return { t: 'zahl', v: String(x) };
  if (typeof x === 'string') return { t: 'text', v: x };
  return { t: 'code', v: t(`BLOB mit ${x.length} Byte`, `BLOB of ${x.length} bytes`) };
};

/** SELECT as text, columns aligned */
function print(cols: string[], rows: SqlValue[][]) {
  const lines = [cols, ...rows.map((row) => row.map((x) => (x === null ? 'NULL' : String(x))))];
  const widths = cols.map((_, i) => Math.max(...lines.map((line) => line[i].length)));
  return lines.map((line) => `${line.map((cell, i) => cell.padEnd(widths[i])).join(' | ').trimEnd()}\n`).join('');
}

/** Runs all statements, the result of the last query counts */
function query(db: Database, sql: string): Val {
  let result: Val = { t: 'tabelle', cols: [], rows: [] };
  for (const statement of db.iterateStatements(sql)) {
    const rows: Val[][] = [];
    while (statement.step()) rows.push(statement.get().map(val));
    const cols = statement.getColumnNames();
    if (cols.length) result = { t: 'tabelle', cols, rows };
  }
  return result;
}

/** All tables and views with their first rows, these are the "variables" of the debugger */
function tables(db: Database): [string, Val][] {
  const names = db.exec("SELECT name, type FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' ORDER BY rowid")[0]?.values ?? [];
  return names.map(([name, type]) => {
    const quoted = `"${String(name).replaceAll('"', '""')}"`;
    try {
      const value = query(db, `SELECT * FROM ${quoted} LIMIT ${MAX_ROWS}`);
      // Don't count views, a recursive one could be endless
      const count = type === 'table' ? Number(db.exec(`SELECT COUNT(*) FROM ${quoted}`)[0].values[0][0]) : 0;
      return [String(name), count > MAX_ROWS ? { ...value, mehr: count - MAX_ROWS } : value] as [string, Val];
    } catch (e) {
      return [String(name), { t: 'code', v: (e as Error).message }];
    }
  });
}

const lineAt = (code: string, index: number) => code.slice(0, index).split('\n').length;

export async function runSql(sql: SqlJsStatic, { code, tests, trace, call }: Request): Promise<RawResult> {
  const db = new sql.Database();
  const steps: Step[] = [];
  const checks: RawResult['checks'] = [];
  let output = '';
  let line = 1;
  let stopped = false;
  let error: Problem | undefined;
  const record = (at: number, ret?: Val) => steps.push({ line: at, fn: '', vars: tables(db), out: output.length, ...(ret && { ret }) });

  try {
    const statements = db.iterateStatements(code);
    for (;;) {
      const rest = statements.getRemainingSQL();
      const blank = rest.match(/^(?:\s|;|--.*|\/\*[\s\S]*?\*\/)*/)![0];
      line = lineAt(code, code.length - rest.length + blank.length);
      const { value: statement, done } = statements.next();
      if (done) break;
      if (trace && steps.length >= MAX_STEPS) {
        stopped = true;
        break;
      }
      if (trace) record(line);
      const rows: SqlValue[][] = [];
      while (statement.step()) rows.push(statement.get());
      const cols = statement.getColumnNames();
      if (cols.length) output += print(cols, rows);
    }

    if (trace && !stopped) {
      record(0);
      if (call) {
        line = 0;
        record(0, query(db, call));
      }
    } else if (!trace) {
      for (const test of tests) {
        // A test may change data, the next one never notices
        db.run('SAVEPOINT test');
        try {
          checks.push({ got: query(db, test.call), want: query(db, test.expect) });
        } catch (e) {
          checks.push({ error: (e as Error).message });
        } finally {
          db.run('ROLLBACK TO test; RELEASE test');
        }
      }
    }
  } catch (e) {
    error = { message: `SQL: ${(e as Error).message}`, ...(line && { line }) };
  } finally {
    db.close();
  }
  return { output, steps, checks, error, ...(stopped && { stopped }) };
}
