import type { RawResult, Request, Result } from './types';

export type Answer = { ready: true } | { failed: string } | { id: number; result: RawResult & Pick<Result, 'types'> } | { id: number; failed: string };

const text = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Verbindet eine Laufzeit mit der Seite: erst „bereit“, dann eine Antwort je Anfrage. */
export function serve(starting: Promise<(request: Request) => Promise<RawResult & Pick<Result, 'types'>>>) {
  const send = (answer: Answer) => self.postMessage(answer);
  starting.then(() => send({ ready: true }), (e) => send({ failed: text(e) }));

  self.onmessage = async ({ data }: MessageEvent<{ id: number; request: Request }>) => {
    try {
      const run = await starting;
      send({ id: data.id, result: await run(data.request) });
    } catch (e) {
      send({ id: data.id, failed: text(e) });
    }
  };
}
