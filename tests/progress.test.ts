import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { exercises, exercisesIn, parseExercise } from '../src/lib/exercises';

const load = async (stored: string | null = null) => {
  vi.resetModules();
  vi.stubGlobal('localStorage', { getItem: () => stored, setItem() {} });
  return { ...(await import('../src/lib/progress')), ...(await import('../src/lib/session')) };
};

beforeEach(() => void vi.useFakeTimers({ now: new Date(2026, 2, 1, 12) }));
afterEach(() => void vi.useRealTimers());

test('streak counts days in a row, across months too', async () => {
  const at = async (days: string[]) => (await load(JSON.stringify({ days }))).streak.value;
  expect(await at([])).toBe(0);
  expect(await at(['2026-02-27', '2026-02-28', '2026-03-01'])).toBe(3);
  expect(await at(['2026-02-27', '2026-02-28'])).toBe(2);
  expect(await at(['2026-02-26', '2026-02-27'])).toBe(0);
});

test('broken storage does no harm', async () => {
  expect((await load('{kaputt')).progress.solved).toEqual({});
});

test('a round has three easy, unsolved exercises in three languages', async () => {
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

test('without a round, the next unsolved exercise of the language follows', async () => {
  const own = exercises.filter((e) => e.lang === 'php');
  const { nextExercise, progress } = await load();
  progress.solved[own[1].id] = '2026-03-01';
  expect(nextExercise(own[0])?.id).toBe(own[2].id);
  for (const e of own) progress.solved[e.id] = '2026-03-01';
  expect(nextExercise(own[0])).toBeUndefined();
});

test('stars depend on help, the best result stays', async () => {
  const { progress, markSolved, solutionHelp, starsOf } = await load();
  const [exercise] = exercises;
  expect(starsOf(exercise.id)).toBe(0);
  progress.help[exercise.id] = solutionHelp(exercise);
  expect(markSolved(exercise)).toBe(1);
  progress.help[exercise.id] = exercise.tips.length;
  expect(markSolved(exercise)).toBe(2);
  delete progress.help[exercise.id];
  expect(markSolved(exercise)).toBe(3);
  progress.help[exercise.id] = 1;
  expect(markSolved(exercise)).toBe(2);
  expect(starsOf(exercise.id)).toBe(3);
});

test('old progress without stars stays valid', async () => {
  const { starsOf } = await load(JSON.stringify({ solved: { x: '2026-01-01' } }));
  expect(starsOf('x')).toBe(1);
});

test('snacks: new first, then the oldest, never the same twice', async () => {
  await load();
  const { snacks, nextSnack, eatSnack } = await import('../src/lib/snacks');
  const own = snacks.filter((s) => s.lang === 'python');
  expect(new Set(snacks.map((s) => s.id)).size).toBe(snacks.length);
  eatSnack(own[0].id);
  expect(nextSnack('python').id).toBe(own[1].id);
  own.forEach((s) => eatSnack(s.id));
  expect(nextSnack('python').id).toBe(own[0].id);
  expect(nextSnack('python', own[0].id).id).toBe(own[1].id);
});

test('every bug hunt has its own beetle', () => {
  for (const locale of ['de', 'en'] as const) {
    const names = exercisesIn(locale).flatMap((e) => e.bug ?? []);
    expect(new Set(names).size).toBe(names.length);
  }
});

test('broken exercises say what is missing', () => {
  expect(() => parseExercise('/exercises/de/python/leicht.md', '')).toThrow('language/1-name.md');
  expect(() => parseExercise('/exercises/de/python/1-x.md', '---\ntitle: X\n---\nText')).toThrow('## Tests');
});
