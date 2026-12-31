import blankSpace from 'ts-blank-space';
import { t } from '../lib/i18n';
import ts from 'typescript';
import { runJs } from './run-js';
import type { Problem, RawResult, Request } from './types';

const ENVIRONMENT = `
declare const console: Record<'log' | 'info' | 'warn' | 'error' | 'debug' | 'table', (...values: unknown[]) => void>;
declare function setTimeout(callback: () => void, ms?: number): number;
declare function clearTimeout(id: number): void;
`;
const OPTIONS: ts.CompilerOptions = {
  strict: true,
  noEmit: true,
  target: ts.ScriptTarget.ES2023,
  module: ts.ModuleKind.ESNext,
  moduleDetection: ts.ModuleDetectionKind.Force,
  lib: ['lib.es2023.d.ts'],
  types: [],
  erasableSyntaxOnly: true,
};

const parsed = new Map<string, ts.SourceFile>();

export function checkTypes(request: Request, libs: Record<string, string>): Problem[] {
  const own = request.code.split('\n').length;
  const calls = request.tests.map((test) => `void (${test.call});`);
  const code = [request.code, request.types ?? '', ...calls].join('\n');
  const files: Record<string, string> = { '/exercise.ts': code, '/environment.d.ts': ENVIRONMENT };
  const read = (path: string) => files[path] ?? libs[path.slice(path.lastIndexOf('/') + 1)];

  const program = ts.createProgram(['/exercise.ts', '/environment.d.ts'], OPTIONS, {
    fileExists: (path) => read(path) !== undefined,
    readFile: read,
    getSourceFile(path, target) {
      const cached = parsed.get(path);
      if (cached) return cached;
      const text = read(path);
      if (text === undefined) return undefined;
      const file = ts.createSourceFile(path, text, target, true);
      if (path !== '/exercise.ts') parsed.set(path, file);
      return file;
    },
    getDefaultLibFileName: () => '/lib.es2023.d.ts',
    getDefaultLibLocation: () => '/',
    writeFile() {},
    getCurrentDirectory: () => '/',
    getCanonicalFileName: (path) => path,
    useCaseSensitiveFileNames: () => true,
    getNewLine: () => '\n',
  });

  const file = program.getSourceFile('/exercise.ts')!;
  return [...program.getSyntacticDiagnostics(file), ...program.getSemanticDiagnostics(file)].map((diagnostic) => {
    const line = file.getLineAndCharacterOfPosition(diagnostic.start ?? 0).line + 1;
    const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
    if (line <= own) return { message, line };
    const source = code.split('\n');
    // 2578: @ts-expect-error without an error, so the type is too loose
    if (diagnostic.code === 2578) return { message: t(`Dein Typ ist zu locker. Das hier müsste TypeScript ablehnen: ${source[line].trim()}`, `Your type is too loose. TypeScript should reject this: ${source[line].trim()}`) };
    return { message: `${message}\n${t('bei', 'at')}: ${source[line - 1].trim()}` };
  });
}

export async function runTs(request: Request): Promise<RawResult> {
  return runJs({ ...request, code: blankSpace(request.code) });
}
