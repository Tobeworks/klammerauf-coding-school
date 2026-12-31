import { computed, reactive, watch } from 'vue';

const KEY = 'klammer-auf';

interface Progress {
  /** Aufgabe → Tag, an dem sie zuletzt gelöst wurde */
  solved: Record<string, string>;
  /** Tage, an denen Code gelaufen ist */
  days: string[];
  drafts: Record<string, string>;
}

function load(): Progress {
  const empty: Progress = { solved: {}, days: [], drafts: {} };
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

export function markSolved(id: string) {
  progress.solved[id] = dayKey(0);
}

/** Tage am Stück. Wer heute noch nicht dran war, behält die Serie von gestern. */
export const streak = computed(() => {
  let ago = progress.days.includes(dayKey(0)) ? 0 : 1;
  let count = 0;
  while (progress.days.includes(dayKey(ago++))) count++;
  return count;
});
