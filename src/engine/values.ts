import type { Check, RawResult, Request, Result, Val } from './types';
import { t } from '../lib/i18n';

/** Short form of a value, the way you would type it in code. */
export function show(value: Val, inside = false): string {
  if ('v' in value) return value.t === 'text' ? `"${value.v}"` : value.v;
  if (value.t === 'tabelle') return value.rows.map((row) => `(${row.map((cell) => (cell.t === 'text' ? `'${cell.v}'` : show(cell))).join(', ')})`).join(', ') || t('keine Zeilen', 'no rows');
  const more = value.mehr ? t(`, … ${value.mehr} weitere`, `, … ${value.mehr} more`) : '';
  if (value.t === 'liste') return `${value.n ?? ''}[${value.items.map(([, item]) => show(item, true)).join(', ')}${more}]`;
  const body = value.items.map(([key, item]) => `${key}: ${show(item, true)}`).join(', ');
  return `${value.n ? `${value.n} ` : ''}{${body && !inside ? ` ${body}${more} ` : body + more}}`;
}

/** Same value? For objects and associative arrays the order does not matter. */
export function same(a: Val, b: Val): boolean {
  if (a.t !== b.t) return false;
  // For queries the rows count, not the names of the columns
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
    const { got, want, error } = raw.checks[i] ?? { error: t('Nicht ausgeführt, weil das Programm vorher abgebrochen ist.', 'Not run because the program stopped before.') };
    return { ...test, got, want, error, ok: !error && !!got && !!want && same(got, want) };
  });
  return { ...raw, checks };
}
