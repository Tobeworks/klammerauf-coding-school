---
title: Geheimpost
tower: 2
---
Schon Cäsar verschob beim Schreiben jeden Buchstaben um ein paar Plätze. Aus `A` wird mit 3 Schritten `D`, und nach `Z` geht es wieder bei `A` los.

Schreib `verschluessle(text, schritte)` für Großbuchstaben. Alles andere bleibt, wie es ist.

## Start
```js
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function verschluessle(text, schritte) {
  // Dein Code
}

console.log(verschluessle('KEKS', 3));
```

## Solution
```js
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function verschluessle(text, schritte) {
  let geheim = '';
  for (const zeichen of text) {
    const platz = ALPHABET.indexOf(zeichen);
    geheim += platz < 0 ? zeichen : ALPHABET[(platz + schritte) % 26];
  }
  return geheim;
}

console.log(verschluessle('KEKS', 3));
```

## Tests
- `verschluessle('KEKS', 3)` → `'NHNV'`
- `verschluessle('XYZ', 3)` → `'ABC'`
- `verschluessle('HALLO, DU!', 1)` → `'IBMMP, EV!'`

## Hints
1. Geh mit `for (const zeichen of text)` Zeichen für Zeichen durch und bau einen neuen Text auf.
2. `ALPHABET.indexOf(zeichen)` sagt dir den Platz, oder `-1`, wenn es kein Großbuchstabe ist.
3. Mit `% 26` springst du hinter dem Z wieder an den Anfang.

## Cheat sheet
**Im Kreis zählen:** Der Rest beim Teilen bleibt immer unter der Grenze.
```js
(24 + 3) % 26;  // 1
```
**Platz suchen:** `indexOf` liefert `-1`, wenn nichts gefunden wurde.

## Manual
- [Rest mit %](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder)
- [indexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf)
