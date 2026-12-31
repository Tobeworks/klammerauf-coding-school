import { instrumentJs, parseJs } from './instrument-js';
import { t } from '../lib/i18n';
import { MAX_STEPS, type RawResult, type Request, type Step, type Val } from './types';
import { show } from './values';

const MAX_ITEMS = 40;

export function toVal(x: unknown, depth = 0): Val {
  if (x === null || x === undefined) return { t: 'leer', v: String(x) };
  switch (typeof x) {
    case 'string': return { t: 'text', v: x };
    case 'number': return { t: 'zahl', v: String(x) };
    case 'bigint': return { t: 'zahl', v: `${x}n` };
    case 'boolean': return { t: 'wahr', v: String(x) };
    case 'function': return { t: 'code', v: `ƒ ${x.name || t('(anonym)', '(anonymous)')}` };
    case 'symbol': return { t: 'code', v: String(x) };
  }
  if (x instanceof Error) return { t: 'code', v: `${x.name}: ${x.message}` };
  if (x instanceof Date) return { t: 'code', v: x.toISOString() };
  if (x instanceof RegExp) return { t: 'code', v: String(x) };
  if (x instanceof Promise) return { t: 'code', v: 'Promise' };
  if (depth > 4) return { t: 'code', v: '…' };

  const pack = (t: 'liste' | 'map' | 'objekt', entries: [unknown, unknown][], n?: string): Val => ({
    t,
    ...(n && { n }),
    items: entries.slice(0, MAX_ITEMS).map(([key, value]) => [typeof key === 'object' ? show(toVal(key, depth + 1)) : String(key), toVal(value, depth + 1)]),
    ...(entries.length > MAX_ITEMS && { mehr: entries.length - MAX_ITEMS }),
  });
  if (Array.isArray(x)) return pack('liste', Array.from(x, (value, i) => [i, value]));
  if (x instanceof Set) return pack('liste', [...x].map((value, i) => [i, value]), 'Set');
  if (x instanceof Map) return pack('map', [...x], 'Map');
  const name = Object.getPrototypeOf(x)?.constructor?.name;
  return name && name !== 'Object' ? pack('objekt', Object.entries(x), name) : pack('map', Object.entries(x));
}

class Stop extends Error {}

const AsyncFunction = (async () => {}).constructor as FunctionConstructor;
const describe = (e: unknown) => (e instanceof Error ? `${e.name}: ${e.message}` : `${t('Geworfen', 'Thrown')}: ${show(toVal(e))}`);

/** Line from the stack trace. `new Function` puts two lines in front. Safari names no lines. */
function errorLine(e: unknown, lines: number) {
  const match = e instanceof Error && e.stack?.match(/(?:<anonymous>|Function):(\d+):\d+/);
  const line = match ? Number(match[1]) - 2 : 0;
  return line > 0 && line <= lines ? line : undefined;
}

export async function runJs(request: Request): Promise<RawResult> {
  const result: RawResult = { output: '', steps: [], checks: [] };
  const lines = request.code.split('\n').length;

  try {
    parseJs(request.code);
  } catch (e) {
    const { message, loc } = e as Error & { loc?: { line: number } };
    result.error = { message: `SyntaxError: ${message.replace(/ \(\d+:\d+\)$/, '')}`, line: loc?.line };
    return result;
  }

  const print = (...values: unknown[]) => {
    result.output += `${values.map((v) => (typeof v === 'string' ? v : show(toVal(v)))).join(' ')}\n`;
  };
  const console = { log: print, info: print, warn: print, error: print, debug: print, table: print };

  const record = (line: number, fn: string, getters: Record<string, () => unknown>, extra?: Partial<Step>) => {
    if (result.steps.length >= MAX_STEPS) throw new Stop();
    const vars: Step['vars'] = [];
    for (const [name, get] of Object.entries(getters)) {
      try {
        const value = get();
        if (typeof value !== 'function' && !(name === 'this' && value === undefined)) vars.push([name, toVal(value)]);
      } catch {
        // The variable does not exist here yet
      }
    }
    result.steps.push({ line, fn, vars, out: result.output.length, ...extra });
  };
  const step = (line: number, fn: string, getters: Record<string, () => unknown>) => {
    record(line, fn, getters);
    return true;
  };
  const ret = (line: number, fn: string, getters: Record<string, () => unknown>, value: unknown) => {
    record(line, fn, getters, { ret: toVal(value) });
    return value;
  };
  const check = async (got: () => unknown, want: () => unknown) => {
    try {
      result.checks.push({ got: toVal(await got()), want: toVal(await want()) });
    } catch (e) {
      result.checks.push({ error: describe(e) });
    }
  };

  let source: string;
  if (request.trace) {
    const { code, end } = instrumentJs(request.code);
    source = `${code}\n;${request.call ? `__s(0,"",{});__r(0,"",{},await(${request.call}));` : `__s(0,"",${end});`}`;
  } else {
    source = `${request.code}\n;${request.tests.map((t) => `await __c(async()=>(${t.call}),async()=>(${t.expect}));`).join('')}`;
  }

  try {
    await AsyncFunction('console', '__s', '__r', '__c', `"use strict";${source}`)(console, step, ret, check);
  } catch (e) {
    if (e instanceof Stop) result.stopped = true;
    else result.error = { message: describe(e), line: request.trace ? result.steps.at(-1)?.line || undefined : errorLine(e, lines) };
  }
  return result;
}
