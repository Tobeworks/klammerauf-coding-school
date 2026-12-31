---
title: Der Merkzettel
tower: 2
---
Das Orakel denkt bei jeder Frage lange nach, auch wenn du sie gerade erst gestellt hast. Gib ihm einen Merkzettel.

Schreib `merke(frage)`. Heraus kommt eine Funktion, die dasselbe antwortet, für jeden Wert aber nur einmal wirklich fragt.

## Start
```js
function merke(frage) {
  return (wert) => frage(wert);
}
```

## Solution
```js
function merke(frage) {
  const zettel = new Map();
  return (wert) => {
    if (!zettel.has(wert)) zettel.set(wert, frage(wert));
    return zettel.get(wert);
  };
}
```

## Tests
- `merke((x) => x * 2)(4)` → `8`
- `(() => { let fragen = 0; const orakel = merke((x) => { fragen++; return x * 2; }); orakel(2); orakel(2); orakel(3); return fragen; })()` → `2`
- `(() => { let fragen = 0; const orakel = merke(() => { fragen++; return undefined; }); orakel(1); orakel(1); return fragen; })()` → `1`

## Hints
1. Der Zettel gehört in die äußere Funktion, damit er zwischen den Aufrufen bleibt.
2. Eine `Map` merkt sich zu jedem Wert eine Antwort: `set`, `get` und `has`.
3. Frag mit `has`, nicht nach dem Inhalt. Auch `undefined` ist eine Antwort.

## Cheat sheet
**Map:** wie ein Objekt, aber jeder Wert darf Schlüssel sein.
```js
const zettel = new Map();
zettel.set(2, 'zwei');
zettel.has(2);  // true
zettel.get(2);  // 'zwei'
```

## Manual
- [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
