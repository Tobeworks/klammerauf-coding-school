import type { Lang, Test } from '../engine/types';

export interface Exercise {
  id: string;
  lang: Lang;
  level: number;
  /** Jede Sprache darf mehrere Türme haben, im Kopf mit „turm: 2“ */
  tower: number;
  title: string;
  /** Nur bei Bug-Jagden: Name des Käfers in der Sammlung */
  bug?: string;
  story: string;
  start: string;
  solution: string;
  tests: Test[];
  tips: string[];
  sheet: string;
  manual: string;
  types?: string;
}

const HEADINGS = ['Start', 'Lösung', 'Tests', 'Tipps', 'Spickzettel', 'Handbuch', 'Typprüfung'];
const LANGS: Lang[] = ['javascript', 'typescript', 'python', 'php', 'sql'];

/** Liest eine Aufgabe aus Markdown. Sprache ist der Ordner, Level die erste Ziffer im Dateinamen. */
export function parseExercise(path: string, source: string): Exercise {
  const fail = (reason: string): never => {
    throw new Error(`${path}: ${reason}`);
  };
  const [, lang, level, name] = path.match(/([a-z]+)\/(\d)-([\w-]+)\.md$/) ?? fail('Der Pfad muss sprache/1-name.md heißen.');
  if (!LANGS.includes(lang as Lang)) fail(`„${lang}“ ist keine bekannte Sprache.`);
  const [, head, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? fail('Der Kopf zwischen --- und --- fehlt.');
  const meta = Object.fromEntries(head.split('\n').map((line) => line.split(/:\s*(.*)/).slice(0, 2)));

  const parts = body.split(new RegExp(`^## (${HEADINGS.join('|')})$`, 'm'));
  const sections = new Map<string, string>();
  for (let i = 1; i < parts.length; i += 2) sections.set(parts[i], parts[i + 1].trim());
  const section = (heading: string) => sections.get(heading) ?? fail(`Der Abschnitt „## ${heading}“ fehlt.`);
  const code = (heading: string) => section(heading).match(/^```\w*\n([\s\S]*?)\n```$/)?.[1] ?? fail(`„## ${heading}“ braucht genau einen Codeblock.`);

  const tests = section('Tests').split('\n').filter(Boolean).map((line): Test => {
    const [, call, expect] = line.match(/^- `(.+)` → `(.+)`$/) ?? fail(`Diesen Test verstehe ich nicht: ${line}`);
    return { call, expect };
  });

  return {
    id: `${lang}/${level}-${name}`,
    lang: lang as Lang,
    level: Number(level),
    tower: Number(meta.turm ?? 1) || fail('„turm“ muss eine Zahl ab 1 sein.'),
    title: meta.titel ?? fail('Im Kopf fehlt „titel“.'),
    bug: meta.art === 'bug' ? (meta.kaefer ?? 'Namenloser Käfer') : undefined,
    story: parts[0].trim(),
    start: code('Start'),
    solution: code('Lösung'),
    tests,
    tips: section('Tipps').split('\n').filter(Boolean).map((line) => line.replace(/^\d+\.\s*/, '')),
    sheet: section('Spickzettel'),
    manual: section('Handbuch'),
    types: sections.has('Typprüfung') ? code('Typprüfung') : undefined,
  };
}

const files = import.meta.glob<string>('/aufgaben/**/*.md', { query: '?raw', import: 'default', eager: true });

export const exercises = Object.entries(files)
  .filter(([path]) => !path.endsWith('README.md'))
  .map(([path, source]) => parseExercise(path, source))
  .sort((a, b) => a.lang.localeCompare(b.lang) || a.tower - b.tower || a.id.localeCompare(b.id));

export const bugHunts = exercises.filter((exercise) => exercise.bug);

export const findExercise = (id: string) => exercises.find((exercise) => exercise.id === id);
