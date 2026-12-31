import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import blankSpace from 'ts-blank-space';
import { expect, test } from 'vitest';
import shim from '../src/engine/process-shim.ts?raw';

test('php-parser loads without process, like in the browser', () => {
  const bundle = readFileSync('node_modules/php-parser/dist/php-parser.js', 'utf8');
  const load = (before: string) => runInContext(`var self = globalThis; ${before}\n${bundle}\n; typeof self.PhpParser`, createContext({}));
  expect(() => load('')).toThrow('process is not defined');
  expect(load(blankSpace(shim))).toBe('function');
});
