import { readFileSync } from 'node:fs';
import { PhpNode } from 'php-wasm/PhpNode';
import { loadPyodide } from 'pyodide';
import initSqlJs from 'sql.js/dist/sql-wasm.js';
import { beforeAll, describe, expect, test } from 'vitest';
import { LuaFactory } from 'wasmoon';
import harness from '../src/engine/harness.py?raw';
import { buildPhp, readPhp } from '../src/engine/php-script';
import { runJs } from '../src/engine/run-js';
import { runLua } from '../src/engine/run-lua';
import { runSql } from '../src/engine/run-sql';
import { checkTypes, runTs } from '../src/engine/run-ts';
import { MAX_STEPS, type Lang, type RawResult, type Request } from '../src/engine/types';
import { finish, show } from '../src/engine/values';
import { exercises } from '../src/lib/exercises';
import { compareOutput, snacks } from '../src/lib/snacks';

// Dieselben Laufzeiten wie im Browser, nur ohne Worker
const engines = { javascript: runJs, typescript: runTs } as Record<Lang, (request: Request) => Promise<RawResult>>;
const libs = JSON.parse(readFileSync('public/laufzeit/ts-libs.json', 'utf8'));

beforeAll(async () => {
  const python = await loadPyodide();
  python.runPython(harness);
  const run = python.globals.get('run_request');
  engines.python = async (request) => JSON.parse(run(JSON.stringify(request), MAX_STEPS));

  const sql = await initSqlJs();
  engines.sql = (request) => runSql(sql, request);
  const lua = new LuaFactory();
  engines.lua = (request) => runLua(lua, request);

  const php = new PhpNode({ version: '8.4' });
  let output = '';
  php.addEventListener('output', (event: Event) => (output += (event as CustomEvent).detail));
  engines.php = async (request) => {
    const script = buildPhp(request);
    if (typeof script !== 'string') return script;
    output = '';
    await php.run(script);
    await php.refresh();
    return readPhp(output);
  };
}, 60_000);

const run = async (lang: Lang, request: Partial<Request>) => {
  const full: Request = { code: '', tests: [], ...request };
  return finish(await engines[lang](full), full);
};

describe.each(exercises)('$id', ({ lang, start, solution, tests, types, tips }) => {
  const typeProblems = (code: string) => (lang === 'typescript' ? checkTypes({ code, tests, types }, libs) : []);

  test('Lösung besteht', async () => {
    const result = await run(lang, { code: solution, tests });
    expect(result.error).toBeUndefined();
    expect(result.checks.filter((check) => !check.ok)).toEqual([]);
    expect(typeProblems(solution)).toEqual([]);
    expect(tips.length).toBeGreaterThan(0);
  });

  test('Startcode besteht noch nicht', async () => {
    const result = await run(lang, { code: start, tests });
    expect(result.checks.every((check) => check.ok) && !typeProblems(start).length).toBe(false);
  });

  test('Debugger kommt zum selben Ergebnis', async () => {
    for (const { call, expect: want } of tests) {
      const plain = await run(lang, { code: solution, tests: [{ call, expect: want }] });
      const traced = await run(lang, { code: solution, trace: true, call });
      expect(traced.error).toBeUndefined();
      expect(traced.output).toBe(plain.output);
      expect(traced.steps.at(-1)!.ret).toEqual(plain.checks[0].got);
      expect(traced.steps.some((step) => step.line > 0 && (step.fn || lang === 'sql'))).toBe(true);
    }
    const failing = await run(lang, { code: start, trace: true, call: tests[0].call });
    expect(failing.steps.length).toBeGreaterThan(0);
  });
});

test.each(snacks)('$id gibt aus, was die Auflösung behauptet', async ({ lang, code, output }) => {
  const result = await run(lang, { code });
  expect(result.error).toBeUndefined();
  expect(result.output.trim()).toBe(output);
  if (lang === 'typescript') expect(checkTypes({ code, tests: [] }, libs)).toEqual([]);
});

test.each(snacks)('$id: „Jetzt du“ ist lösbar, aber noch nicht gelöst', async ({ lang, challenge }) => {
  const solves = async (code: string) => {
    const result = await run(lang, { code });
    return !result.error && compareOutput(result.output, challenge.output).every((line) => line.ok);
  };
  expect(await solves(challenge.solution)).toBe(true);
  expect(await solves(challenge.start)).toBe(false);
  if (lang === 'typescript') expect(checkTypes({ code: challenge.solution, tests: [] }, libs)).toEqual([]);
});

test('Ausgabe vergleichen: Zeile für Zeile, mit Hinweis bei fast richtig', () => {
  const ok = (got: string, want: string) => compareOutput(got, want).map((line) => line.ok);
  expect(ok('a \nb\n', 'a\nb')).toEqual([true, true]);
  expect(ok('a', 'a\nb')).toEqual([true, false]);
  expect(ok('a\nb', 'a')).toEqual([true, false]);
  expect(ok('', 'a')).toEqual([false]);
  expect(compareOutput('[1,2]', '[1, 2]')[0]).toMatchObject({ ok: false, close: true });
  expect(compareOutput('', 'a')[0].close).toBe(false);
});

/** Alles, was der Debugger verfolgen können muss: verschachtelte Funktionen, Schleifen ohne Klammern, Fehler. */
const loops: Record<Exclude<Lang, 'sql'>, string> = {
  javascript: `let s = 0;
for (let i = 0; i < 3; i++) s += i;
for (const x of [1, 2]) if (x > 1) s += x; else s -= x;
let n = 2; while (n) n--;
do n++; while (n < 2);
class Box { #v = 1; constructor(v) { this.v = v; } get() { return this.v; } static make = (v) => new Box(v); }
switch (n) { case 2: { s += Box.make(5).get(); break; } default: s = 0; }
try { null.x } catch ({ name }) { s += name.length } finally { s++ }
console.log('ä🙂', s);`,
  typescript: `const f = <T,>(x: T): T => x;
let s: number = 0;
for (const x of [1, 2] as const) s += f(x);
console.log('ä🙂', s + 14);`,
  python: `s = 0
for i in range(3):
    s += i
class Box:
    def __init__(self, v):
        self.v = v
try:
    {}["x"]
except KeyError:
    s += Box(14).v
print("ä🙂", s)`,
  php: `<?php
declare(strict_types=1);
$s = 0;
for ($i = 0; $i < 3; $i++) $s += $i;
foreach ([1, 2] as $k => $x) if ($x > 5) $s = 0; elseif ($x > 1) $s += $x; else $s -= $x;
$n = 2; while ($n) $n--;
do { $n++; } while ($n < 2);
final class Box { public function __construct(private readonly int $v) {} public function get(): int { return ($this->v + 1) * 2; } }
$add = function (int $z) use (&$s) { $s += $z; };
switch ($n) { case 2: $add((new Box(3))->get()); break; default: $s = 0; }
try { intdiv(1, 0); } catch (DivisionByZeroError $e) { $s += 5; } finally { $s += 1; }
echo 'ä🙂 ', $s, "\\n";`,
  lua: `s = 0
for i = 1, 3 do s = s + i end
local Box = {}
Box.__index = Box
function Box.new(v) return setmetatable({ v = v }, Box) end
function Box:get() return self.v end
local n = 2
repeat n = n - 1 until n == 0
while n < 2 do n = n + 1 end
local co = coroutine.wrap(function(a) local b = coroutine.yield(a) return b end)
s = s + co(1) + co(2)
if not pcall(error, 'x') then s = s + Box.new(5):get() end
print('ä🙂 ' .. s)`,
};

describe.each(Object.entries(loops) as [Exclude<Lang, 'sql'>, string][])('Debugger: %s', (lang, code) => {
  test('ändert das Programm nicht', async () => {
    const plain = await run(lang, { code });
    const traced = await run(lang, { code, trace: true });
    expect(plain.error).toBeUndefined();
    expect(traced.error).toBeUndefined();
    expect(traced.output).toBe(plain.output);
    expect(plain.output).toMatch(/^ä🙂 \d+\n$/);
    expect(traced.steps.at(-1)!.out).toBe(plain.output.length);
    expect(traced.steps.at(-1)!.vars.map(([name]) => name.replace('$', ''))).toContain('s');
  });

  test('hält Endlosschleifen an', async () => {
    const endless = lang === 'python' ? 'n = 0\nwhile True:\n    n += 1' : lang === 'php' ? '<?php $n = 0; while (true) $n++;'  : lang === 'lua' ? 'local n = 0\nwhile true do n = n + 1 end' : 'let n = 0; while (true) n++;';
    const result = await run(lang, { code: endless, trace: true });
    expect(result.stopped).toBe(true);
    expect(result.steps.length).toBe(MAX_STEPS);
  });

  test('nennt die Zeile eines Fehlers', async () => {
    const broken = { javascript: '\nlet a = 1;\na.b.c;', typescript: '\nlet a: any = 1;\na.b.c;', python: '\na = 1\na.b', php: '<?php\n$a = 1;\nstrlen([]);', lua: '\nlocal a = 1\na.b.c()' }[lang];
    const syntax = { javascript: '\nlet = = 1', typescript: '\nlet = = 1', python: '\nif x\n  1', php: "<?php\nif (;", lua: '\nif x x' }[lang];
    expect((await run(lang, { code: broken })).error?.line).toBe(3);
    expect((await run(lang, { code: broken, trace: true })).error?.line).toBe(3);
    expect((await run(lang, { code: syntax })).error?.line).toBe(2);
    expect((await run(lang, { code: syntax, trace: true })).error?.line).toBe(2);
  });
});

test('Werte lesen sich wie Code', async () => {
  const { checks } = await run('javascript', { tests: [{ call: "[1, 'a', { b: null }]", expect: '0' }] });
  expect(show(checks[0].got!)).toBe('[1, "a", {b: null}]');
});

describe('SQL', () => {
  test('Debugger zeigt nach jeder Anweisung die Tabellen', async () => {
    const code = "CREATE TABLE t (n INTEGER, x TEXT);\n-- Kommentar; mit Semikolon\nINSERT INTO t VALUES (1, 'a;b'), (2, NULL);\nSELECT 'ä🙂' AS y;";
    const plain = await run('sql', { code });
    const { steps, output, error } = await run('sql', { code, trace: true });
    expect(error).toBeUndefined();
    expect(output).toBe(plain.output);
    expect(steps.map((step) => step.line)).toEqual([1, 3, 4, 0]);
    expect(steps.at(-1)!.out).toBe(output.length);
    expect(show(steps[2].vars[0][1])).toBe("(1, 'a;b'), (2, NULL)");
  });

  test('nennt die Zeile eines Fehlers', async () => {
    for (const trace of [false, true]) {
      expect((await run('sql', { code: 'SELECT 1;\n\nSELECT x FROM weg;', trace })).error).toEqual({ message: 'SQL: no such table: weg', line: 3 });
      expect((await run('sql', { code: 'SELECT 1;\nSELEKT 2;', trace })).error?.line).toBe(2);
    }
  });

  test('Tests ändern die Daten nicht füreinander, die Reihenfolge zählt', async () => {
    const tests = [
      { call: 'DELETE FROM t; SELECT * FROM t', expect: 'SELECT 1 WHERE 0' },
      { call: 'SELECT * FROM t', expect: 'VALUES (1), (2)' },
      { call: 'SELECT * FROM t', expect: 'VALUES (2), (1)' },
    ];
    const { checks } = await run('sql', { code: 'CREATE TABLE t (n); INSERT INTO t VALUES (1), (2);', tests });
    expect(checks.map((check) => check.ok)).toEqual([true, true, false]);
  });
});
