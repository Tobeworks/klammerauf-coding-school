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
  [/attempt to index a nil/, 'Hier ist nil, also gar nichts da, worauf du zugreifen könntest. Der Debugger zeigt, woher das Nichts kommt.'],
  [/attempt to call a nil/, 'Diese Funktion gibt es nicht. Stimmt der Name, und ist sie nicht aus Versehen local?'],
  [/attempt to (perform arithmetic|concatenate|compare)/, 'Hier passt ein Wert nicht zur Rechnung, oft ist er nil oder vom falschen Typ.'],
  [/stack overflow/, 'Die Funktion ruft sich immer weiter selbst auf. Es fehlt ein Fall, in dem sie aufhört.'],
  [/SyntaxError|ParseError|Parse error/, 'So kann die Sprache den Code nicht lesen. Meist fehlt eine Klammer, ein Komma oder ein Anführungszeichen, gern auch eine Zeile weiter oben.'],
];

export const explain = (message: string) => HINTS.find(([pattern]) => pattern.test(message))?.[1];
