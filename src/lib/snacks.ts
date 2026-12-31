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
  /** „Jetzt du“: Code so ändern, dass er `output` ausgibt */
  challenge: { task: string; start: string; output: string; solution: string };
}

export interface OutputLine {
  got?: string;
  want?: string;
  ok: boolean;
  /** Nur Leerzeichen oder Groß- und Kleinschreibung passen nicht */
  close: boolean;
}

/** Ausgabe Zeile für Zeile mit dem Ziel vergleichen. Leerraum am Zeilenende sieht niemand, also zählt er nicht. */
export function compareOutput(got: string, want: string): OutputLine[] {
  const lines = (text: string) => (text.trim() ? text.replace(/^\n+|\s+$/g, '').split('\n').map((line) => line.trimEnd()) : []);
  const squash = (line?: string) => line?.replace(/\s/g, '').toLowerCase();
  const [a, b] = [lines(got), lines(want)];
  return Array.from({ length: Math.max(a.length, b.length) }, (_, i) => ({ got: a[i], want: b[i], ok: a[i] === b[i], close: a[i] !== b[i] && squash(a[i]) === squash(b[i]) }));
}

const slug = (title: string) => title.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '-');

/** Eine Datei je Sprache: Überschrift, Frage, Code, erwartete Ausgabe, Auflösung, dann dasselbe zum Selberschreiben */
const files = import.meta.glob<string>('/snacks/*.md', { query: '?raw', import: 'default', eager: true });

export const snacks = Object.entries(files).flatMap(([path, source]) => {
  const lang = path.match(/(\w+)\.md$/)![1] as Lang;
  return source.split(/^## /m).slice(1).map((part): Snack => {
    const match = part.match(/^(.+)\n([\s\S]*?)```\w+\n([\s\S]*?)\n```\s*```ausgabe\n([\s\S]*?)\n```\s*([\s\S]+?)\n### Jetzt du\n([\s\S]*?)```\w+\n([\s\S]*?)\n```\s*```ausgabe\n([\s\S]*?)\n```\s*```loesung\n([\s\S]*?)\n```\s*$/);
    if (!match) throw new Error(`${path}: Bei „${part.split('\n')[0]}“ fehlt Frage, Code, Ausgabe, Auflösung oder „Jetzt du“.`);
    const [, title, question, code, output, answer, task, start, target, solution] = match;
    return { id: `snack/${lang}/${slug(title)}`, lang, title, question, code, output, answer, challenge: { task, start, output: target, solution } };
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
