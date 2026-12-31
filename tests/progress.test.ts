import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { exercises, parseExercise } from '../src/lib/exercises';

const load = async (stored: string | null = null) => {
  vi.resetModules();
  vi.stubGlobal('localStorage', { getItem: () => stored, setItem() {} });
  return { ...(await import('../src/lib/progress')), ...(await import('../src/lib/session')) };
};

beforeEach(() => void vi.useFakeTimers({ now: new Date(2026, 2, 1, 12) }));
afterEach(() => void vi.useRealTimers());

test('Serie zählt Tage am Stück, auch über den Monatswechsel', async () => {
  const at = async (days: string[]) => (await load(JSON.stringify({ days }))).streak.value;
  expect(await at([])).toBe(0);
  expect(await at(['2026-02-27', '2026-02-28', '2026-03-01'])).toBe(3);
  expect(await at(['2026-02-27', '2026-02-28'])).toBe(2);
  expect(await at(['2026-02-26', '2026-02-27'])).toBe(0);
});

test('kaputter Speicher stört nicht', async () => {
  expect((await load('{kaputt')).progress.solved).toEqual({});
});

test('eine Runde hat drei leichte, ungelöste Aufgaben in drei Sprachen', async () => {
  const solved = Object.fromEntries(exercises.filter((e) => e.level === 1).map((e) => [e.id, '2026-01-01']));
  const { startSession, session, nextExercise } = await load(JSON.stringify({ solved }));
  startSession();
  const round = session.value!.ids.map((id) => exercises.find((e) => e.id === id)!);
  expect(new Set(round.map((e) => e.lang)).size).toBe(3);
  expect(round.every((e) => e.level === 2)).toBe(true);
  expect(nextExercise(round[0])?.id).toBe(round[1].id);
  expect(nextExercise(round[2])).toBeUndefined();
  vi.advanceTimersByTime(61_000);
  expect(session.value!.clock).toBe('8:59');
  vi.advanceTimersByTime(600_000);
  expect(session.value!.over).toBe(true);
});

test('ohne Runde kommt die nächste ungelöste Aufgabe der Sprache', async () => {
  const own = exercises.filter((e) => e.lang === 'php');
  const { nextExercise, progress } = await load();
  progress.solved[own[1].id] = '2026-03-01';
  expect(nextExercise(own[0])?.id).toBe(own[2].id);
  for (const e of own) progress.solved[e.id] = '2026-03-01';
  expect(nextExercise(own[0])).toBeUndefined();
});

test('fehlerhafte Aufgaben sagen, was fehlt', () => {
  expect(() => parseExercise('/aufgaben/python/leicht.md', '')).toThrow('sprache/1-name.md');
  expect(() => parseExercise('/aufgaben/python/1-x.md', '---\ntitel: X\n---\nText')).toThrow('## Tests');
});
