---
title: Sortiermaschine
---
Im Lager liegen Dinge wild durcheinander. Die Sortiermaschine legt sie nach Anfangsbuchstaben in Kisten.

Schreib `sortiere(dinge)`. Heraus kommt ein Objekt: der Buchstabe als Schlüssel, dazu eine Liste mit allen passenden Dingen.

## Start
```js
function sortiere(dinge) {
  const kisten = {};
  // Dein Code
  return kisten;
}

console.log(sortiere(['Apfel', 'Birne', 'Ananas']));
```

## Solution
```js
function sortiere(dinge) {
  const kisten = {};
  for (const ding of dinge) {
    const buchstabe = ding[0];
    kisten[buchstabe] ??= [];
    kisten[buchstabe].push(ding);
  }
  return kisten;
}

console.log(sortiere(['Apfel', 'Birne', 'Ananas']));
```

## Tests
- `sortiere(['Apfel', 'Birne', 'Ananas'])` → `{ A: ['Apfel', 'Ananas'], B: ['Birne'] }`
- `sortiere(['Zange'])` → `{ Z: ['Zange'] }`
- `sortiere([])` → `{}`

## Hints
1. Den ersten Buchstaben bekommst du mit `ding[0]`.
2. Bevor du etwas in eine Kiste legst, muss es die Kiste geben.
3. `kisten[buchstabe] ??= []` legt die Liste nur an, wenn sie noch fehlt.

## Cheat sheet
**Dynamischer Schlüssel:** eckige Klammern statt Punkt.
```js
kisten[buchstabe] = [];
```
**Nur setzen, wenn leer:** `??=` greift bei `null` und `undefined`.
```js
zaehler[wort] ??= 0;
```
**Fertig eingebaut:** `Object.groupBy(liste, (x) => …)` macht genau das in neuen Browsern.

## Manual
- [Zuweisung mit ??=](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment)
- [Object.groupBy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy)
