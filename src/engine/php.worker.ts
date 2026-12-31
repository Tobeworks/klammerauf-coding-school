import { buildPhp, readPhp } from './php-script';
import { serve } from './serve';
import type { Request } from './types';

async function start() {
  // php-wasm grabs document and window while loading but never uses them here
  Object.assign(self, { document: {}, window: self });
  const base = new URL('/laufzeit/php/', self.location.origin).href;
  const { PhpBase } = await import(/* @vite-ignore */ `${base}PhpBase.mjs`);
  const php = new PhpBase(import(/* @vite-ignore */ `${base}php8.4-web.mjs`), { version: '8.4' });
  let output = '';
  php.addEventListener('output', (event: CustomEvent<string[]>) => (output += event.detail));
  await php.binary;

  return async (request: Request) => {
    const script = buildPhp(request);
    if (typeof script !== 'string') return script;
    output = '';
    try {
      await php.run(script);
      return readPhp(output);
    } finally {
      // Otherwise PHP still knows the old functions on the next run
      await php.refresh();
    }
  };
}

serve(start());
