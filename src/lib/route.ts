import { computed, ref } from 'vue';
import type { Lang } from '../engine/types';
import { findExercise } from './exercises';
import { langs } from './languages';
import { snacks } from './snacks';

const hash = ref(location.hash);
addEventListener('hashchange', () => (hash.value = location.hash));

export const exerciseLink = (id: string) => `#/aufgabe/${id}`;
export const snackLink = (id: string) => `#/${id}`;
export const playgroundLink = (lang: Lang) => `#/spielwiese/${lang}`;

/** Current page from the address, anything unknown leads to the home page. */
export const route = computed(() => {
  const [, page, ...rest] = hash.value.split('/');
  const exercise = page === 'aufgabe' ? findExercise(rest.join('/')) : undefined;
  if (exercise) return { lang: exercise.lang, exercise, snack: undefined };
  const snack = snacks.find(({ id }) => snackLink(id) === hash.value);
  if (snack) return { lang: snack.lang, exercise: undefined, snack };
  if (page === 'spielwiese' && langs.includes(rest[0] as Lang)) return { lang: rest[0] as Lang, exercise: undefined, snack: undefined };
  return undefined;
});
