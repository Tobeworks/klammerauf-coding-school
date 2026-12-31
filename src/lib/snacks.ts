import type { Lang } from '../engine/types';
import { progress } from './progress';

export interface Snack {
  id: string;
  lang: Lang;
  title: string;
  question: string;
  code: string;
  /** Prüft `pnpm test`, damit die Auflösung stimmt */
  output: string;
  answer: string;
}

const slug = (title: string) => title.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '-');

/** Eine Datei je Sprache: Überschrift, Frage, Code, erwartete Ausgabe, Auflösung */
const files = import.meta.glob<string>('/snacks/*.md', { query: '?raw', import: 'default', eager: true });

export const snacks = Object.entries(files).flatMap(([path, source]) => {
  const lang = path.match(/(\w+)\.md$/)![1] as Lang;
  return source.split(/^## /m).slice(1).map((part): Snack => {
    const match = part.match(/^(.+)\n([\s\S]*?)```\w+\n([\s\S]*?)\n```\s*```ausgabe\n([\s\S]*?)\n```\s*([\s\S]+)$/);
    if (!match) throw new Error(`${path}: Bei „${part.split('\n')[0]}“ fehlt Frage, Code, Ausgabe oder Auflösung.`);
    const [, title, question, code, output, answer] = match;
    return { id: `snack/${lang}/${slug(title)}`, lang, title, question, code, output, answer };
  });
});

/** Zuerst Neues, danach der Snack, der am längsten her ist */
export const nextSnack = (lang: Lang, current?: string) =>
  snacks
    .filter((snack) => snack.lang === lang && snack.id !== current)
    .sort((a, b) => progress.snacks.indexOf(a.id) - progress.snacks.indexOf(b.id))[0];

export function eatSnack(id: string) {
  progress.snacks = [...progress.snacks.filter((other) => other !== id), id];
}
