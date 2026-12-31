export type Lang = 'javascript' | 'typescript' | 'python' | 'php' | 'sql' | 'lua';

/** Ein Wert aus einer der Sprachen, so wie der Debugger ihn zeichnet. */
export type Val =
  | { t: 'text' | 'zahl' | 'wahr' | 'leer' | 'code'; v: string }
  | { t: 'liste' | 'map' | 'objekt'; n?: string; items: [string, Val][]; mehr?: number }
  | { t: 'tabelle'; cols: string[]; rows: Val[][]; mehr?: number };

/** Ein Schnappschuss kurz vor einer Zeile. line 0 steht für den Aufruf von außen oder das Programmende. */
export interface Step {
  line: number;
  fn: string;
  vars: [string, Val][];
  /** So viele Zeichen Ausgabe gab es zu diesem Zeitpunkt */
  out: number;
  ret?: Val;
}

export interface Test {
  call: string;
  expect: string;
}

export interface Check extends Test {
  ok: boolean;
  got?: Val;
  want?: Val;
  error?: string;
}

export interface Problem {
  message: string;
  line?: number;
}

export interface Request {
  code: string;
  tests: Test[];
  /** Aufzeichnen statt prüfen */
  trace?: boolean;
  /** Dieser Ausdruck wird beim Aufzeichnen nach dem Programm ausgewertet */
  call?: string;
  /** Nur TypeScript: zusätzlicher Code für die Typprüfung */
  types?: string;
}

/** Was eine Laufzeit zurückgibt, `ok` rechnet erst `finish` aus. */
export interface RawResult {
  output: string;
  steps: Step[];
  checks: { got?: Val; want?: Val; error?: string }[];
  error?: Problem;
  /** Nach MAX_STEPS angehalten */
  stopped?: boolean;
}

export interface Result extends Omit<RawResult, 'checks'> {
  checks: Check[];
  types?: Problem[];
}

export const MAX_STEPS = 2000;
