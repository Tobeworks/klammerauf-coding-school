import { readFileSync } from 'node:fs';
import { PhpNode } from 'php-wasm/PhpNode';
import { loadPyodide } from 'pyodide';
import { beforeAll, describe, expect, test } from 'vitest';
import harness from '../src/engine/harness.py?raw';
import { buildPhp, readPhp } from '../src/engine/php-script';
import { runJs } from '../src/engine/run-js';
import { checkTypes, runTs } from '../src/engine/run-ts';
import { MAX_STEPS, type Lang, type RawResult, type Request } from '../src/engine/types';
import { finish, show } from '../src/engine/values';
import { exercises } from '../src/lib/exercises';
import { snacks } from '../src/lib/snacks';

// Dieselben Laufzeiten wie im Browser, nur ohne Worker
const engines = { javascript: runJs, typescript: runTs } as Record<Lang, (request: Request) => Promise<RawResult>>;
const libs = JSON.parse(readFileSync('public/laufzeit/ts-libs.json', 'utf8'));

beforeAll(async () => {
  const python = await loadPyodide();
  python.runPython(harness);
  const run = python.globals.get('run_request');
  engines.python = async (request) => JSON.parse(run(JSON.stringify(request), MAX_STEPS));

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
      expect(traced.steps.some((step) => step.line > 0 && step.fn)).toBe(true);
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

/** Alles, was der Debugger verfolgen können muss: verschachtelte Funktionen, Schleifen ohne Klammern, Fehler. */
const loops: Record<Lang, string> = {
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
};

describe.each(Object.entries(loops) as [Lang, string][])('Debugger: %s', (lang, code) => {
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
    const endless = lang === 'python' ? 'n = 0\nwhile True:\n    n += 1' : lang === 'php' ? '<?php $n = 0; while (true) $n++;' : 'let n = 0; while (true) n++;';
    const result = await run(lang, { code: endless, trace: true });
    expect(result.stopped).toBe(true);
    expect(result.steps.length).toBe(MAX_STEPS);
  });

  test('nennt die Zeile eines Fehlers', async () => {
    const broken = { javascript: '\nlet a = 1;\na.b.c;', typescript: '\nlet a: any = 1;\na.b.c;', python: '\na = 1\na.b', php: '<?php\n$a = 1;\nstrlen([]);' }[lang];
    const syntax = { javascript: '\nlet = = 1', typescript: '\nlet = = 1', python: '\nif x\n  1', php: "<?php\nif (;" }[lang];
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
