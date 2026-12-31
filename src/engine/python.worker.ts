import harness from './harness.py?raw';
import { serve } from './serve';
import { MAX_STEPS } from './types';

async function start() {
  const base = new URL('/laufzeit/python/', self.location.origin).href;
  const { loadPyodide } = (await import(/* @vite-ignore */ `${base}pyodide.mjs`)) as typeof import('pyodide');
  const python = await loadPyodide({ indexURL: base });
  python.runPython(harness);
  const run = python.globals.get('run_request');
  return async (request: unknown) => JSON.parse(run(JSON.stringify(request), MAX_STEPS));
}

serve(start());
