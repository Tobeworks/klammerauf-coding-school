import type { Val } from '../engine/types';
import { t } from './i18n';
import { same, show } from '../engine/values';

/** Turns common error messages into a hint about what to look at. */
const HINTS: [RegExp, string][] = [
  [/IndentationError|TabError/, t('Die Einrückung stimmt nicht. In Python gehören Zeilen mit gleicher Einrückung zusammen.', 'The indentation is off. In Python, lines with the same indentation belong together.')],
  [/(\S+) is not defined|name '(\w+)' is not defined/, t('Diesen Namen gibt es hier nicht. Tippfehler, oder erst später angelegt?', 'This name doesn’t exist here. A typo, or created only later?')],
  [/Undefined variable|Undefined array key/, t('Darauf wird zugegriffen, bevor es angelegt ist. Schau auf Schreibweise und Reihenfolge.', 'This is used before it exists. Check the spelling and the order.')],
  [/before initialization|UnboundLocalError/, t('Die Variable wird benutzt, bevor sie ihren ersten Wert bekommt.', 'The variable is used before it gets its first value.')],
  [/(?:properties|property) of (undefined|null)|on null|'NoneType' object/, t('Hier ist gar nichts da, worauf du zugreifen könntest. Der Debugger zeigt, woher das Nichts kommt.', 'There is nothing here that you could access. The debugger shows where the nothing comes from.')],
  [/is not a function|not callable|undefined function|undefined method/i, t('Das hier ist keine Funktion. Stimmen Name und Punkt davor?', 'This is not a function. Are the name and the dot before it right?')],
  [/is not iterable/, t('Eine Schleife braucht etwas zum Durchlaufen, etwa eine Liste.', 'A loop needs something to walk through, such as a list.')],
  [/Assignment to constant/, t('Mit const angelegt heißt: kein neuer Wert. Nimm let, wenn er sich ändern soll.', 'Created with const means: no new value. Use let if it should change.')],
  [/Maximum call stack|RecursionError/, t('Die Funktion ruft sich immer weiter selbst auf. Es fehlt ein Fall, in dem sie aufhört.', 'The function keeps calling itself. It lacks a case in which it stops.')],
  [/IndexError|KeyError/, t('Diese Stelle gibt es nicht. Listen zählen ab 0, und Schlüssel müssen genau passen.', 'This place doesn’t exist. Lists count from 0, and keys have to match exactly.')],
  [/DivisionByZero|ZeroDivision/, t('Durch null wird geteilt. Welcher Wert ist da leer?', 'Something is divided by zero. Which value is empty there?')],
  [/must be of type|unsupported operand|can only concatenate/, t('Hier treffen zwei verschiedene Typen aufeinander, zum Beispiel Text und Zahl.', 'Two different types meet here, for example text and a number.')],
  [/no such (table|column)/, t('Diese Tabelle oder Spalte gibt es nicht. Stimmt die Schreibweise? Text gehört in einfache Anführungszeichen.', 'This table or column doesn’t exist. Is the spelling right? Text belongs in single quotes.')],
  [/ambiguous column/, t('Die Spalte gibt es in mehreren Tabellen. Schreib den Tabellennamen davor, etwa gaeste.name.', 'Several tables have this column. Put the table name in front, such as guests.name.')],
  [/misuse of aggregate/, t('COUNT, SUM und Co. rechnen erst nach dem Gruppieren. Nach ihrem Ergebnis filterst du mit HAVING.', 'COUNT, SUM and friends only work after grouping. To filter by their result, use HAVING.')],
  [/constraint failed/, t('Die Tabelle lehnt diese Daten ab, zum Beispiel weil etwas doppelt ist oder fehlt.', 'The table rejects this data, for example because something is missing or there twice.')],
  [/SQL: .*(syntax error|incomplete input)/, t('So kann SQL das nicht lesen. Meist fehlt ein Komma, eine Klammer oder das Semikolon davor.', 'SQL can’t read it like this. Usually a comma, a bracket or the semicolon before it is missing.')],
  [/SyntaxError|ParseError|Parse error/, t('So kann die Sprache den Code nicht lesen. Meist fehlt eine Klammer, ein Komma oder ein Anführungszeichen, gern auch eine Zeile weiter oben.', 'The language can’t read the code like this. Usually a bracket, a comma or a quotation mark is missing, often one line further up.')],
];

export const explain = (message: string) => HINTS.find(([pattern]) => pattern.test(message))?.[1];

const KINDS: Record<Val['t'], string> = {
  text: t('ein Text', 'text'),
  zahl: t('eine Zahl', 'a number'),
  wahr: t('wahr oder falsch', 'true or false'),
  leer: t('nichts', 'nothing'),
  code: t('Code', 'code'),
  liste: t('eine Liste', 'a list'),
  map: t('eine Sammlung mit Schlüsseln', 'a collection with keys'),
  objekt: t('ein Objekt', 'an object'),
  tabelle: t('eine Tabelle', 'a table'),
};

/** Says how a wrong result differs from the expected one. */
export function explainDifference(want: Val, got: Val): string | undefined {
  if (got.t === 'leer' && want.t !== 'leer') return t('Hier kommt nichts zurück. Fehlt ein return, oder wird es in diesem Fall nie erreicht?', 'Nothing comes back here. Is a return missing, or is it never reached in this case?');
  if (want.t !== got.t) {
    if ('v' in want && 'v' in got && want.v === got.v) return t(`Der Inhalt stimmt, der Typ nicht: Erwartet ist ${KINDS[want.t]}, bei dir ist es ${KINDS[got.t]}.`, `The content is right, the type isn’t: expected ${KINDS[want.t]}, yours is ${KINDS[got.t]}.`);
    return t(`Erwartet ist ${KINDS[want.t]}, bei dir ist es ${KINDS[got.t]}.`, `Expected ${KINDS[want.t]}, yours is ${KINDS[got.t]}.`);
  }
  if ('v' in want && 'v' in got) {
    if (want.t === 'wahr') return t('Genau umgekehrt.', 'Exactly the other way round.');
    if (want.t === 'zahl') {
      const off = Math.abs(Number(want.v) - Number(got.v));
      if (off === 0) return t('Der Wert stimmt, aber das eine ist eine ganze Zahl, das andere eine Kommazahl.', 'The value is right, but one is a whole number and the other a decimal.');
      return off === 1 ? t('Genau um eins daneben. Schau dir Anfang und Ende deiner Zählung an.', 'Off by exactly one. Look at where your counting starts and ends.') : undefined;
    }
    if (want.t !== 'text') return undefined;
    const squash = (text: string) => text.replace(/\s/g, '').toLowerCase();
    if (squash(want.v) === squash(got.v)) return t('Fast! Nur Leerzeichen oder Groß- und Kleinschreibung stimmen nicht.', 'Almost! Only spaces or upper and lower case are off.');
    const [a, b] = [[...want.v], [...got.v]];
    const at = a.findIndex((char, i) => char !== b[i]);
    if (at < 0) return t(`Der Anfang stimmt, am Ende ist „${b.slice(a.length).join('')}“ zu viel.`, `The beginning is right, but there is an extra “${b.slice(a.length).join('')}” at the end.`);
    if (at === b.length) return t(`Der Anfang stimmt, am Ende fehlt „${a.slice(at).join('')}“.`, `The beginning is right, but “${a.slice(at).join('')}” is missing at the end.`);
    return at ? t(`Bis „${a.slice(0, at).join('')}“ stimmt es, danach weicht es ab.`, `It is right up to “${a.slice(0, at).join('')}”, after that it differs.`) : undefined;
  }

  const table = want.t === 'tabelle';
  const rows = (value: Val): Val[] => (value.t === 'tabelle' ? value.rows.map((cells) => ({ t: 'liste', items: cells.map((cell, i) => [String(i), cell]) })) : 'items' in value ? value.items.map(([, item]) => item) : []);
  if (table || want.t === 'liste') {
    const [a, b] = [rows(want), rows(got)];
    const [one, many] = table ? t(['Zeile', 'Zeilen'], ['Row', 'rows']) : t(['Eintrag', 'Einträge'], ['Entry', 'entries']);
    const count = (value: Val, list: Val[]) => list.length + (('mehr' in value && value.mehr) || 0);
    const [wanted, given] = [count(want, a), count(got, b)];
    if (wanted !== given) return t(`Die Anzahl der ${many} stimmt nicht: erwartet ${wanted}, bekommen ${given}.`, `The number of ${many} is off: expected ${wanted}, got ${given}.`);
    const sorted = (list: Val[]) => list.map((item) => show(item)).sort().join('\n');
    if (sorted(a) === sorted(b)) return t('Alles da, nur die Reihenfolge stimmt nicht.', 'Everything is there, only the order is wrong.');
    const at = a.findIndex((item, i) => !same(item, b[i]));
    return at < 0 ? undefined : t(`${one} Nummer ${at + 1} stimmt noch nicht.`, `${one} number ${at + 1} isn’t right yet.`);
  }
  if (!('items' in want) || !('items' in got)) return undefined;
  const given = new Map(got.items);
  const wanted = new Map(want.items);
  const missing = want.items.find(([key]) => !given.has(key));
  if (missing) return t(`Der Schlüssel ${missing[0]} fehlt.`, `The key ${missing[0]} is missing.`);
  const extra = got.items.find(([key]) => !wanted.has(key));
  if (extra) return t(`Der Schlüssel ${extra[0]} ist zu viel.`, `The key ${extra[0]} shouldn’t be there.`);
  const wrong = want.items.find(([key, item]) => !same(item, given.get(key)!));
  return wrong && t(`Bei ${wrong[0]} steht der falsche Wert.`, `${wrong[0]} has the wrong value.`);
}
