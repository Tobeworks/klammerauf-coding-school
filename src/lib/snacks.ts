import type { Lang } from '../engine/types';
import { locale, type Locale } from './i18n';
import { progress } from './progress';

export interface Snack {
  id: string;
  lang: Lang;
  title: string;
  question: string;
  code: string;
  /** Checked by `pnpm test` so that the answer is right */
  output: string;
  answer: string;
  /** "Your turn": change the code so that it prints `output` */
  challenge: { task: string; start: string; output: string; solution: string };
}

export interface OutputLine {
  got?: string;
  want?: string;
  ok: boolean;
  /** Only spaces or upper and lower case are off */
  close: boolean;
}

/** Compares the output with the target line by line. Nobody sees spaces at the end of a line, so they don't count. */
export function compareOutput(got: string, want: string): OutputLine[] {
  const lines = (text: string) => (text.trim() ? text.replace(/^\n+|\s+$/g, '').split('\n').map((line) => line.trimEnd()) : []);
  const squash = (line?: string) => line?.replace(/\s/g, '').toLowerCase();
  const [a, b] = [lines(got), lines(want)];
  return Array.from({ length: Math.max(a.length, b.length) }, (_, i) => ({ got: a[i], want: b[i], ok: a[i] === b[i], close: a[i] !== b[i] && squash(a[i]) === squash(b[i]) }));
}

const slug = (title: string) => title.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '-');

/** One file per language: heading, question, code, expected output, answer, then the same again to write yourself */
const files = import.meta.glob<string>('/snacks/*/*.md', { query: '?raw', import: 'default', eager: true });

export const snacksIn = (locale: Locale) => Object.entries(files).filter(([path]) => path.startsWith(`/snacks/${locale}/`)).flatMap(([path, source]) => {
  const lang = path.match(/(\w+)\.md$/)![1] as Lang;
  return source.split(/^## /m).slice(1).map((part): Snack => {
    const match = part.match(/^(.+)\n([\s\S]*?)```\w+\n([\s\S]*?)\n```\s*```output\n([\s\S]*?)\n```\s*([\s\S]+?)\n### Your turn\n([\s\S]*?)```\w+\n([\s\S]*?)\n```\s*```output\n([\s\S]*?)\n```\s*```solution\n([\s\S]*?)\n```\s*$/);
    if (!match) throw new Error(`${path}: "${part.split('\n')[0]}" lacks a question, code, output, answer or "Your turn".`);
    const [, heading, question, code, output, answer, task, start, target, solution] = match;
    // Translations name the id of the original: ## Title {#id}
    const [, title, id = slug(title)] = heading.match(/^(.+?)(?: \{#([\w-]+)\})?$/)!;
    return { id: `snack/${lang}/${id}`, lang, title, question, code, output, answer, challenge: { task, start, output: target, solution } };
  });
});

export const snacks = snacksIn(locale);

/** New ones first, then the one read longest ago */
export const nextSnack = (lang: Lang, current?: string) =>
  snacks
    .filter((snack) => snack.lang === lang && snack.id !== current)
    .sort((a, b) => progress.snacks.indexOf(a.id) - progress.snacks.indexOf(b.id))[0];

export function eatSnack(id: string) {
  progress.snacks = [...progress.snacks.filter((other) => other !== id), id];
}
