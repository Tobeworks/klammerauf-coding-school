import type { Answer } from './serve';
import { locale, t } from '../lib/i18n';
import type { Lang, Request, Result } from './types';
import { finish } from './values';

const TIMEOUT = 6000;

const create: Record<Lang, () => Worker> = {
  javascript: () => new Worker(new URL('./js.worker.ts', import.meta.url), { type: 'module' }),
  typescript: () => new Worker(new URL('./ts.worker.ts', import.meta.url), { type: 'module' }),
  python: () => new Worker(new URL('./python.worker.ts', import.meta.url), { type: 'module' }),
  php: () => new Worker(new URL('./php.worker.ts', import.meta.url), { type: 'module' }),
  sql: () => new Worker(new URL('./sql.worker.ts', import.meta.url), { type: 'module' }),
};

interface Runtime {
  worker: Worker;
  ready: Promise<void>;
}
const runtimes = new Map<Lang, Runtime>();
let nextId = 0;

function stop(lang: Lang) {
  runtimes.get(lang)?.worker.terminate();
  runtimes.delete(lang);
}

/** Starts the language as soon as the page opens, so nobody waits on the first run. */
export function warmUp(lang: Lang): Promise<void> {
  const running = runtimes.get(lang);
  if (running) return running.ready;

  const worker = create[lang]();
  const ready = new Promise<void>((resolve, reject) => {
    const fail = (reason: string) => {
      stop(lang);
      reject(new Error(t(`Die Sprache konnte nicht starten: ${reason}`, `The language could not start: ${reason}`)));
    };
    worker.addEventListener('message', ({ data }: MessageEvent<Answer>) => {
      if ('ready' in data) resolve();
      else if (!('id' in data)) fail(data.failed);
    });
    worker.addEventListener('error', (event) => fail(event.message || t('Datei nicht gefunden', 'file not found')));
  });
  runtimes.set(lang, { worker, ready });
  return ready;
}

export async function run(lang: Lang, request: Request): Promise<Result> {
  await warmUp(lang);
  const { worker } = runtimes.get(lang)!;
  const id = ++nextId;

  return new Promise((resolve, reject) => {
    const end = () => {
      clearTimeout(timer);
      worker.removeEventListener('message', receive);
    };
    const receive = ({ data }: MessageEvent<Answer>) => {
      if (!('id' in data) || data.id !== id) return;
      end();
      if ('failed' in data) reject(new Error(data.failed));
      else resolve({ ...finish(data.result, request), types: data.result.types });
    };
    const timer = setTimeout(() => {
      end();
      stop(lang);
      void warmUp(lang).catch(() => {});
      const message = t('Nach 6 Sekunden angehalten. Läuft da eine Schleife endlos? Der Debugger zeigt dir, wo sie sich dreht.', 'Stopped after 6 seconds. Is a loop running forever? The debugger shows you where it spins.');
      resolve(finish({ output: '', steps: [], checks: [], error: { message } }, request));
    }, TIMEOUT);
    worker.addEventListener('message', receive);
    worker.postMessage({ id, request, locale });
  });
}
