import { computed, ref } from 'vue';
import { exercises, type Exercise } from './exercises';
import { langs } from './languages';
import { progress } from './progress';

const MINUTES = 10;

const ids = ref<string[]>([]);
const endsAt = ref(0);
const now = ref(0);
let ticker: ReturnType<typeof setInterval> | undefined;

/** Three exercises in three languages: unsolved first, easy before hard. Once everything is solved, the oldest comes back. */
export function startSession() {
  const rank = (exercise: Exercise) => `${progress.solved[exercise.id] ?? ''}#${exercise.level}`;
  ids.value = langs
    .map((lang) => ({ lang, luck: Math.random() }))
    .sort((a, b) => a.luck - b.luck)
    .slice(0, 3)
    .map(({ lang }) => exercises.filter((e) => e.lang === lang).sort((a, b) => rank(a).localeCompare(rank(b)))[0].id);

  now.value = Date.now();
  endsAt.value = now.value + MINUTES * 60_000;
  clearInterval(ticker);
  ticker = setInterval(() => {
    now.value = Date.now();
    if (now.value >= endsAt.value) clearInterval(ticker);
  }, 1000);
  return ids.value[0];
}

export function endSession() {
  clearInterval(ticker);
  ids.value = [];
}

export const session = computed(() => {
  if (!ids.value.length) return undefined;
  const seconds = Math.max(0, Math.ceil((endsAt.value - now.value) / 1000));
  return { ids: ids.value, over: seconds === 0, clock: `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` };
});

/** During a round the next of the three, otherwise the next unsolved one in the same language. */
export function nextExercise(current: Exercise): Exercise | undefined {
  if (session.value) {
    const id = ids.value[ids.value.indexOf(current.id) + 1];
    return ids.value.includes(current.id) ? exercises.find((e) => e.id === id) : undefined;
  }
  const same = exercises.filter((e) => e.lang === current.lang);
  const at = same.findIndex((e) => e.id === current.id);
  return [...same.slice(at + 1), ...same.slice(0, at)].find((e) => !progress.solved[e.id]);
}
