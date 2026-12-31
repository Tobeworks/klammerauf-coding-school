import { computed, reactive, watch } from 'vue';
import type { Exercise } from './exercises';

const KEY = 'klammer-auf';

interface Progress {
  /** Aufgabe → Tag, an dem sie zuletzt gelöst wurde */
  solved: Record<string, string>;
  /** Tage, an denen Code gelaufen ist */
  days: string[];
  drafts: Record<string, string>;
  /** Bestes Ergebnis je Aufgabe, 1 bis 3 */
  stars: Record<string, number>;
  /** Gezeigte Tipps im laufenden Versuch. Die Lösung zählt als einer mehr, als es Tipps gibt */
  help: Record<string, number>;
  /** Gelesene Wissenssnacks, der neueste zuletzt */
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
    // Speicher gesperrt oder voll: üben geht trotzdem
  }
});

// sv schreibt Datumsangaben als JJJJ-MM-TT, in Ortszeit
const dayKey = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toLocaleDateString('sv');
};

export function practisedToday() {
  if (!progress.days.includes(dayKey(0))) progress.days.push(dayKey(0));
}

export const solutionHelp = (exercise: Exercise) => exercise.tips.length + 1;

/** Drei Sterne ohne Hilfe, zwei mit Tipps, einer mit Lösung. Das beste Ergebnis bleibt stehen. */
export function markSolved(exercise: Exercise) {
  const help = progress.help[exercise.id] ?? 0;
  const earned = help === 0 ? 3 : help < solutionHelp(exercise) ? 2 : 1;
  progress.solved[exercise.id] = dayKey(0);
  progress.stars[exercise.id] = Math.max(earned, progress.stars[exercise.id] ?? 0);
  return earned;
}

/** Vor den Sternen Gelöstes hat keine Wertung und bekommt einen */
export const starsOf = (id: string) => (progress.solved[id] ? (progress.stars[id] ?? 1) : 0);

/** Tage am Stück. Wer heute noch nicht dran war, behält die Serie von gestern. */
export const streak = computed(() => {
  let ago = progress.days.includes(dayKey(0)) ? 0 : 1;
  let count = 0;
  while (progress.days.includes(dayKey(ago++))) count++;
  return count;
});
