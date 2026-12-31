import type { RawResult, Request, Result } from './types';
import { setLocale, type Locale } from '../lib/i18n';

export type Answer = { ready: true } | { failed: string } | { id: number; result: RawResult & Pick<Result, 'types'> } | { id: number; failed: string };

const text = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Connects a runtime with the page: first "ready", then one answer per request. */
export function serve(starting: Promise<(request: Request) => Promise<RawResult & Pick<Result, 'types'>>>) {
  const send = (answer: Answer) => self.postMessage(answer);
  starting.then(() => send({ ready: true }), (e) => send({ failed: text(e) }));

  self.onmessage = async ({ data }: MessageEvent<{ id: number; request: Request; locale: Locale }>) => {
    try {
      const run = await starting;
      setLocale(data.locale);
      send({ id: data.id, result: await run(data.request) });
    } catch (e) {
      send({ id: data.id, failed: text(e) });
    }
  };
}
