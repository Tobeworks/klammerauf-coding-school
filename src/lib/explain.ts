import type { Val } from '../engine/types';
import { same, show } from '../engine/values';

/** Übersetzt häufige Fehlermeldungen in einen Hinweis, was man sich ansehen sollte. */
const HINTS: [RegExp, string][] = [
  [/IndentationError|TabError/, 'Die Einrückung stimmt nicht. In Python gehören Zeilen mit gleicher Einrückung zusammen.'],
  [/(\S+) is not defined|name '(\w+)' is not defined/, 'Diesen Namen gibt es hier nicht. Tippfehler, oder erst später angelegt?'],
  [/Undefined variable|Undefined array key/, 'Darauf wird zugegriffen, bevor es angelegt ist. Schau auf Schreibweise und Reihenfolge.'],
  [/before initialization|UnboundLocalError/, 'Die Variable wird benutzt, bevor sie ihren ersten Wert bekommt.'],
  [/(?:properties|property) of (undefined|null)|on null|'NoneType' object/, 'Hier ist gar nichts da, worauf du zugreifen könntest. Der Debugger zeigt, woher das Nichts kommt.'],
  [/is not a function|not callable|undefined function|undefined method/i, 'Das hier ist keine Funktion. Stimmen Name und Punkt davor?'],
  [/is not iterable/, 'Eine Schleife braucht etwas zum Durchlaufen, etwa eine Liste.'],
  [/Assignment to constant/, 'Mit const angelegt heißt: kein neuer Wert. Nimm let, wenn er sich ändern soll.'],
  [/Maximum call stack|RecursionError/, 'Die Funktion ruft sich immer weiter selbst auf. Es fehlt ein Fall, in dem sie aufhört.'],
  [/IndexError|KeyError/, 'Diese Stelle gibt es nicht. Listen zählen ab 0, und Schlüssel müssen genau passen.'],
  [/DivisionByZero|ZeroDivision/, 'Durch null wird geteilt. Welcher Wert ist da leer?'],
  [/must be of type|unsupported operand|can only concatenate/, 'Hier treffen zwei verschiedene Typen aufeinander, zum Beispiel Text und Zahl.'],
  [/no such (table|column)/, 'Diese Tabelle oder Spalte gibt es nicht. Stimmt die Schreibweise? Text gehört in einfache Anführungszeichen.'],
  [/ambiguous column/, 'Die Spalte gibt es in mehreren Tabellen. Schreib den Tabellennamen davor, etwa gaeste.name.'],
  [/misuse of aggregate/, 'COUNT, SUM und Co. rechnen erst nach dem Gruppieren. Nach ihrem Ergebnis filterst du mit HAVING.'],
  [/constraint failed/, 'Die Tabelle lehnt diese Daten ab, zum Beispiel weil etwas doppelt ist oder fehlt.'],
  [/SQL: .*(syntax error|incomplete input)/, 'So kann SQL das nicht lesen. Meist fehlt ein Komma, eine Klammer oder das Semikolon davor.'],
  [/SyntaxError|ParseError|Parse error/, 'So kann die Sprache den Code nicht lesen. Meist fehlt eine Klammer, ein Komma oder ein Anführungszeichen, gern auch eine Zeile weiter oben.'],
];

export const explain = (message: string) => HINTS.find(([pattern]) => pattern.test(message))?.[1];

const KINDS: Record<Val['t'], string> = {
  text: 'ein Text',
  zahl: 'eine Zahl',
  wahr: 'wahr oder falsch',
  leer: 'nichts',
  code: 'Code',
  liste: 'eine Liste',
  map: 'eine Sammlung mit Schlüsseln',
  objekt: 'ein Objekt',
  tabelle: 'eine Tabelle',
};

/** Sagt, worin sich ein falsches Ergebnis vom erwarteten unterscheidet. */
export function explainDifference(want: Val, got: Val): string | undefined {
  if (got.t === 'leer' && want.t !== 'leer') return 'Hier kommt nichts zurück. Fehlt ein return, oder wird es in diesem Fall nie erreicht?';
  if (want.t !== got.t) {
    if ('v' in want && 'v' in got && want.v === got.v) return `Der Inhalt stimmt, der Typ nicht: Erwartet ist ${KINDS[want.t]}, bei dir ist es ${KINDS[got.t]}.`;
    return `Erwartet ist ${KINDS[want.t]}, bei dir ist es ${KINDS[got.t]}.`;
  }
  if ('v' in want && 'v' in got) {
    if (want.t === 'wahr') return 'Genau umgekehrt.';
    if (want.t === 'zahl') {
      const off = Math.abs(Number(want.v) - Number(got.v));
      if (off === 0) return 'Der Wert stimmt, aber das eine ist eine ganze Zahl, das andere eine Kommazahl.';
      return off === 1 ? 'Genau um eins daneben. Schau dir Anfang und Ende deiner Zählung an.' : undefined;
    }
    if (want.t !== 'text') return undefined;
    const squash = (text: string) => text.replace(/\s/g, '').toLowerCase();
    if (squash(want.v) === squash(got.v)) return 'Fast! Nur Leerzeichen oder Groß- und Kleinschreibung stimmen nicht.';
    const [a, b] = [[...want.v], [...got.v]];
    const at = a.findIndex((char, i) => char !== b[i]);
    if (at < 0) return `Der Anfang stimmt, am Ende ist „${b.slice(a.length).join('')}“ zu viel.`;
    if (at === b.length) return `Der Anfang stimmt, am Ende fehlt „${a.slice(at).join('')}“.`;
    return at ? `Bis „${a.slice(0, at).join('')}“ stimmt es, danach weicht es ab.` : undefined;
  }

  const table = want.t === 'tabelle';
  const rows = (value: Val): Val[] => (value.t === 'tabelle' ? value.rows.map((cells) => ({ t: 'liste', items: cells.map((cell, i) => [String(i), cell]) })) : 'items' in value ? value.items.map(([, item]) => item) : []);
  if (table || want.t === 'liste') {
    const [a, b] = [rows(want), rows(got)];
    const [one, many] = table ? ['Zeile', 'Zeilen'] : ['Eintrag', 'Einträge'];
    const count = (value: Val, list: Val[]) => list.length + (('mehr' in value && value.mehr) || 0);
    const [wanted, given] = [count(want, a), count(got, b)];
    if (wanted !== given) return `Die Anzahl der ${many} stimmt nicht: erwartet ${wanted}, bekommen ${given}.`;
    const sorted = (list: Val[]) => list.map((item) => show(item)).sort().join('\n');
    if (sorted(a) === sorted(b)) return 'Alles da, nur die Reihenfolge stimmt nicht.';
    const at = a.findIndex((item, i) => !same(item, b[i]));
    return at < 0 ? undefined : `${one} Nummer ${at + 1} stimmt noch nicht.`;
  }
  if (!('items' in want) || !('items' in got)) return undefined;
  const given = new Map(got.items);
  const wanted = new Map(want.items);
  const missing = want.items.find(([key]) => !given.has(key));
  if (missing) return `Der Schlüssel ${missing[0]} fehlt.`;
  const extra = got.items.find(([key]) => !wanted.has(key));
  if (extra) return `Der Schlüssel ${extra[0]} ist zu viel.`;
  const wrong = want.items.find(([key, item]) => !same(item, given.get(key)!));
  return wrong && `Bei ${wrong[0]} steht der falsche Wert.`;
}
