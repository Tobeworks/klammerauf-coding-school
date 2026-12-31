import { computed, reactive, watch } from 'vue';
import type { Exercise } from './exercises';

const KEY = 'klammer-auf';

interface Progress {
  /** Exercise → day it was last solved */
  solved: Record<string, string>;
  /** Days on which code was run */
  days: string[];
  drafts: Record<string, string>;
  /** Best result per exercise, 1 to 3 */
  stars: Record<string, number>;
  /** Hints shown in the current attempt. The solution counts as one more than there are hints */
  help: Record<string, number>;
  /** Snacks already read, the latest last */
  snacks: string[];
}

function load(): Progress {
  const empty: Progress = { solved: {}, days: [], drafts: {}, stars: {}, help: {}, snacks: [] };
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return empty;
  }
}

export const progress = reactive(load());

watch(progress, () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Storage blocked or full: practicing still works
  }
});

// sv formats dates as YYYY-MM-DD, in local time
const dayKey = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toLocaleDateString('sv');
};

export function practisedToday() {
  if (!progress.days.includes(dayKey(0))) progress.days.push(dayKey(0));
}

export const solutionHelp = (exercise: Exercise) => exercise.tips.length + 1;

/** Three stars without help, two with hints, one with the solution. The best result is kept. */
export function markSolved(exercise: Exercise) {
  const help = progress.help[exercise.id] ?? 0;
  const earned = help === 0 ? 3 : help < solutionHelp(exercise) ? 2 : 1;
  progress.solved[exercise.id] = dayKey(0);
  progress.stars[exercise.id] = Math.max(earned, progress.stars[exercise.id] ?? 0);
  return earned;
}

/** Solved before stars existed means no rating, so it gets one */
export const starsOf = (id: string) => (progress.solved[id] ? (progress.stars[id] ?? 1) : 0);

/** Days in a row. If you haven't practiced today, yesterday's streak still counts. */
export const streak = computed(() => {
  let ago = progress.days.includes(dayKey(0)) ? 0 : 1;
  let count = 0;
  while (progress.days.includes(dayKey(ago++))) count++;
  return count;
});
