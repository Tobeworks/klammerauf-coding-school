import harness from './harness.php?raw';
import { instrumentPhp } from './instrument-php';
import { MAX_STEPS, type RawResult, type Request } from './types';

const MARKER = '__RESULT';

function base64(text: string) {
  let binary = '';
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

/** Der Code läuft in eval(), dort ohne das öffnende <?php, damit declare(strict_types=1) die erste Anweisung bleibt. */
const withoutTag = (code: string) => (/^\s*<\?php/.test(code) ? code.replace('<?php', '     ') : `?>${code}`);

export function buildPhp(request: Request): string | RawResult {
  let code = request.code;
  if (request.trace) {
    try {
      code = instrumentPhp(code);
    } catch (e) {
      const { message, lineNumber } = e as Error & { lineNumber?: number };
      return { output: '', steps: [], checks: [], error: { message: `ParseError: ${message.replace(/^Parse Error\s*:\s*/, '')}`, line: lineNumber } };
    }
  }
  const payload = base64(JSON.stringify({ ...request, code: withoutTag(code) }));
  return harness.replace('__MAX_STEPS', String(MAX_STEPS)).replace("'__REQUEST'", () => `'${payload}'`);
}

export function readPhp(output: string): RawResult {
  const at = output.lastIndexOf(MARKER);
  if (at >= 0) return JSON.parse(output.slice(at + MARKER.length));
  // Kein Ergebnis: exit() oder ein Fehler, den PHP nicht abfangen lässt
  const fatal = output.match(/(?:Fatal|Parse) error:\s*(.+?) in .* on line (\d+)/s);
  return fatal
    ? { output: output.slice(0, fatal.index).trim(), steps: [], checks: [], error: { message: `Fatal error: ${fatal[1]}`, line: Number(fatal[2]) } }
    : { output, steps: [], checks: [], error: { message: 'Das Programm hat sich mit exit oder die selbst beendet.' } };
}
