import type { LuaFactory } from 'wasmoon';
import harness from './harness.lua?raw';
import { MAX_STEPS, type RawResult, type Request } from './types';

/** Jeder Lauf bekommt ein frisches Lua, so bleibt nichts vom letzten übrig. */
export async function runLua(factory: LuaFactory, { code, tests, trace, call }: Request): Promise<RawResult> {
  const lua = await factory.createEngine();
  try {
    await lua.doString(harness);
    const addTest = lua.global.get('klammer_test');
    const run = lua.global.get('klammer_run');
    lua.global.set('klammer_test', undefined);
    lua.global.set('klammer_run', undefined);
    for (const test of tests) addTest(test.call, test.expect);
    return JSON.parse(run(code, !!trace, call ?? '', MAX_STEPS));
  } finally {
    lua.global.close();
  }
}
