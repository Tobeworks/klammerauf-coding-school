import type { Lang, Test } from '../engine/types';
import { locale, type Locale } from './i18n';

export interface Exercise {
  id: string;
  lang: Lang;
  level: number;
  /** Each language may have several towers, set with `tower: 2` in the header */
  tower: number;
  title: string;
  /** Bug hunts only: name of the beetle in the collection */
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

const HEADINGS = ['Start', 'Solution', 'Tests', 'Hints', 'Cheat sheet', 'Manual', 'Type check'];
const LANGS: Lang[] = ['javascript', 'typescript', 'python', 'php', 'sql'];

/** Reads an exercise from Markdown. The folder is the language, the first digit of the file name is the level. */
export function parseExercise(path: string, source: string): Exercise {
  const fail = (reason: string): never => {
    throw new Error(`${path}: ${reason}`);
  };
  const [, lang, level, name] = path.match(/([a-z]+)\/(\d)-([\w-]+)\.md$/) ?? fail('The path must look like language/1-name.md.');
  if (!LANGS.includes(lang as Lang)) fail(`"${lang}" is not a known language.`);
  const [, head, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? fail('The header between --- and --- is missing.');
  const meta = Object.fromEntries(head.split('\n').map((line) => line.split(/:\s*(.*)/).slice(0, 2)));

  const parts = body.split(new RegExp(`^## (${HEADINGS.join('|')})$`, 'm'));
  const sections = new Map<string, string>();
  for (let i = 1; i < parts.length; i += 2) sections.set(parts[i], parts[i + 1].trim());
  const section = (heading: string) => sections.get(heading) ?? fail(`The section "## ${heading}" is missing.`);
  const code = (heading: string) => section(heading).match(/^```\w*\n([\s\S]*?)\n```$/)?.[1] ?? fail(`"## ${heading}" needs exactly one code block.`);

  const tests = section('Tests').split('\n').filter(Boolean).map((line): Test => {
    const [, call, expect] = line.match(/^- `(.+)` → `(.+)`$/) ?? fail(`I don't understand this test: ${line}`);
    return { call, expect };
  });

  return {
    id: `${lang}/${level}-${name}`,
    lang: lang as Lang,
    level: Number(level),
    tower: Number(meta.tower ?? 1) || fail('"tower" must be a number from 1 up.'),
    title: meta.title ?? fail('The header has no "title".'),
    bug: meta.kind === 'bug' ? (meta.bug ?? fail('A bug hunt needs a "bug" in the header.')) : undefined,
    story: parts[0].trim(),
    start: code('Start'),
    solution: code('Solution'),
    tests,
    tips: section('Hints').split('\n').filter(Boolean).map((line) => line.replace(/^\d+\.\s*/, '')),
    sheet: section('Cheat sheet'),
    manual: section('Manual'),
    types: sections.has('Type check') ? code('Type check') : undefined,
  };
}

const files = import.meta.glob<string>('/exercises/*/*/*.md', { query: '?raw', import: 'default', eager: true });

/** The file name is the same in every language of the interface, so progress carries over */
export const exercisesIn = (locale: Locale) =>
  Object.entries(files)
    .filter(([path]) => path.startsWith(`/exercises/${locale}/`))
    .map(([path, source]) => parseExercise(path, source))
    .sort((a, b) => a.lang.localeCompare(b.lang) || a.tower - b.tower || a.id.localeCompare(b.id));

export const exercises = exercisesIn(locale);

export const bugHunts = exercises.filter((exercise) => exercise.bug);

export const findExercise = (id: string) => exercises.find((exercise) => exercise.id === id);
