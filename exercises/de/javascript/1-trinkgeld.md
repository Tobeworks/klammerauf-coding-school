---
title: Das klebrige Plus
tower: 2
kind: bug
bug: Klebriger Pluskäfer
---
Zwölf Euro plus drei Euro Trinkgeld macht 123 Euro, sagt die Kasse. Die Gäste sind empört.

Die Beträge kommen aus einem Eingabefeld, also als Text. Repariere die Rechnung.

## Start
```js
function gesamt(preis, trinkgeld) {
  return preis + trinkgeld;
}

console.log(gesamt('12', '3'));
```

## Solution
```js
function gesamt(preis, trinkgeld) {
  return Number(preis) + Number(trinkgeld);
}

console.log(gesamt('12', '3'));
```

## Tests
- `gesamt('12', '3')` → `15`
- `gesamt('9.5', '0.5')` → `10`
- `gesamt('7', '')` → `7`

## Hints
1. Schau im Debugger auf die Anführungszeichen: Welchen Typ haben die beiden Werte?
2. Bei Texten klebt `+` zusammen, bei Zahlen addiert es.
3. `Number(text)` macht aus Text eine Zahl. Aus leerem Text wird `0`.

## Cheat sheet
**Text in Zahl:**
```js
Number('12');  // 12
Number('');    // 0
Number('Ei');  // NaN
```
Nur `+` klebt. Bei `'12' - '3'` rechnet JavaScript und liefert `9`.

## Manual
- [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number)
- [Addition](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition)
