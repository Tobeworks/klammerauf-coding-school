import type { Check, RawResult, Request, Result, Val } from './types';

/** Kurzschreibweise eines Werts, wie man ihn im Code tippen würde. */
export function show(value: Val, inside = false): string {
  if ('v' in value) return value.t === 'text' ? `"${value.v}"` : value.v;
  if (value.t === 'tabelle') return value.rows.map((row) => `(${row.map((cell) => (cell.t === 'text' ? `'${cell.v}'` : show(cell))).join(', ')})`).join(', ') || 'keine Zeilen';
  const more = value.mehr ? `, … ${value.mehr} weitere` : '';
  if (value.t === 'liste') return `${value.n ?? ''}[${value.items.map(([, item]) => show(item, true)).join(', ')}${more}]`;
  const body = value.items.map(([key, item]) => `${key}: ${show(item, true)}`).join(', ');
  return `${value.n ? `${value.n} ` : ''}{${body && !inside ? ` ${body}${more} ` : body + more}}`;
}

/** Gleicher Wert? Bei Objekten und assoziativen Arrays ist die Reihenfolge egal. */
export function same(a: Val, b: Val): boolean {
  if (a.t !== b.t) return false;
  // Bei Abfragen zählen die Zeilen, nicht wie die Spalten heißen
  if (a.t === 'tabelle') return b.t === 'tabelle' && a.rows.length === b.rows.length && a.rows.every((row, i) => row.length === b.rows[i].length && row.every((cell, j) => same(cell, b.rows[i][j])));
  if (b.t === 'tabelle') return false;
  if ('v' in a || 'v' in b) return 'v' in a && 'v' in b && a.v === b.v;
  if (a.n !== b.n || a.items.length !== b.items.length || a.mehr !== b.mehr) return false;
  if (a.t === 'liste') return a.items.every(([, item], i) => same(item, b.items[i][1]));
  const other = new Map(b.items);
  return a.items.every(([key, item]) => other.has(key) && same(item, other.get(key)!));
}

export function finish(raw: RawResult, request: Request): Result {
  if (request.trace) return { ...raw, checks: [] };
  const checks = request.tests.map((test, i): Check => {
    const { got, want, error } = raw.checks[i] ?? { error: 'Nicht ausgeführt, weil das Programm vorher abgebrochen ist.' };
    return { ...test, got, want, error, ok: !error && !!got && !!want && same(got, want) };
  });
  return { ...raw, checks };
}
