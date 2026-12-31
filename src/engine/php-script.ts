import harness from './harness.php?raw';
import { t } from '../lib/i18n';
import { instrumentPhp } from './instrument-php';
import { MAX_STEPS, type RawResult, type Request } from './types';

const MARKER = '__RESULT';

function base64(text: string) {
  let binary = '';
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

/** The code runs in eval(), without the opening <?php, so that declare(strict_types=1) stays the first statement. */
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
  return harness.replace('__MAX_STEPS', String(MAX_STEPS)).replace('__T_WARNING', t('Warnung', 'Warning')).replace('__T_ON_LINE', t('Zeile', 'line')).replace("'__REQUEST'", () => `'${payload}'`);
}

export function readPhp(output: string): RawResult {
  const at = output.lastIndexOf(MARKER);
  if (at >= 0) return JSON.parse(output.slice(at + MARKER.length));
  // No result: exit() or an error that PHP doesn't let us catch
  const fatal = output.match(/(?:Fatal|Parse) error:\s*(.+?) in .* on line (\d+)/s);
  return fatal
    ? { output: output.slice(0, fatal.index).trim(), steps: [], checks: [], error: { message: `Fatal error: ${fatal[1]}`, line: Number(fatal[2]) } }
    : { output, steps: [], checks: [], error: { message: t('Das Programm hat sich mit exit oder die selbst beendet.', 'The program ended itself with exit or die.') } };
}
