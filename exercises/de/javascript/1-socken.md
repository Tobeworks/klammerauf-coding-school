---
title: Doppelte Socken
tower: 2
---
In der Schublade liegen manche Socken mehrfach. Von jeder Farbe soll nur eine bleiben, in der Reihenfolge, in der sie auftauchen.

Schreib `ohneDoppelte(socken)`.

## Start
```js
function ohneDoppelte(socken) {
  // Dein Code
}

console.log(ohneDoppelte(['rot', 'blau', 'rot']));
```

## Solution
```js
function ohneDoppelte(socken) {
  return [...new Set(socken)];
}

console.log(ohneDoppelte(['rot', 'blau', 'rot']));
```

## Tests
- `ohneDoppelte(['rot', 'blau', 'rot'])` → `['rot', 'blau']`
- `ohneDoppelte(['grün', 'grün', 'grün'])` → `['grün']`
- `ohneDoppelte([])` → `[]`

## Hints
1. Du kannst eine neue Liste füllen und vorher mit `includes` fragen, ob die Farbe schon drin ist.
2. Es gibt etwas, das von Natur aus nichts doppelt enthält: ein `Set`.
3. Aus dem Set wird mit `[...set]` wieder eine Liste.

## Cheat sheet
**Set:** eine Sammlung ohne Doppelte, die sich die Reihenfolge merkt.
```js
const farben = new Set(['rot', 'rot']);
farben.size;  // 1
[...farben];  // ['rot']
```

## Manual
- [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
- [includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)
