export type Lang = 'javascript' | 'typescript' | 'python' | 'php' | 'sql';

/** A value from one of the languages, the way the debugger draws it. */
export type Val =
  | { t: 'text' | 'zahl' | 'wahr' | 'leer' | 'code'; v: string }
  | { t: 'liste' | 'map' | 'objekt'; n?: string; items: [string, Val][]; mehr?: number }
  | { t: 'tabelle'; cols: string[]; rows: Val[][]; mehr?: number };

/** A snapshot right before a line. line 0 stands for the call from outside or the end of the program. */
export interface Step {
  line: number;
  fn: string;
  vars: [string, Val][];
  /** How many characters had been printed at this point */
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
  /** Record instead of check */
  trace?: boolean;
  /** When recording, this expression is evaluated after the program */
  call?: string;
  /** TypeScript only: extra code for the type check */
  types?: string;
}

/** What a runtime returns, `ok` is only worked out by `finish`. */
export interface RawResult {
  output: string;
  steps: Step[];
  checks: { got?: Val; want?: Val; error?: string }[];
  error?: Problem;
  /** Stopped after MAX_STEPS */
  stopped?: boolean;
}

export interface Result extends Omit<RawResult, 'checks'> {
  checks: Check[];
  types?: Problem[];
}

export const MAX_STEPS = 2000;
