---
title: Das letzte Stück
---
Vom Kuchen, vom Kartenstapel, von der Warteliste: Wir wollen immer das Letzte, und TypeScript soll wissen, was es ist.

Schreib `letztes(liste)`. Aus einer Liste von Zahlen kommt eine Zahl, aus einer Liste von Texten ein Text. Ist die Liste leer, kommt `undefined`.

## Start
```ts
function letztes(liste: unknown[]): unknown {
  // Dein Code
}
```

## Solution
```ts
function letztes<T>(liste: T[]): T | undefined {
  return liste.at(-1);
}
```

## Tests
- `letztes([1, 2, 3])` → `3`
- `letztes(['Torte', 'Krümel'])` → `'Krümel'`
- `letztes([])` → `undefined`

## Type check
```ts
const zahl: number | undefined = letztes([1, 2, 3]);
const text: string | undefined = letztes(['a', 'b']);
// @ts-expect-error
const verwechselt: string | undefined = letztes([1, 2, 3]);
```

## Hints
1. Gib der Funktion einen Platzhalter für den Typ: `letztes<T>`.
2. Rein kommt `T[]`, raus kommt `T | undefined`.
3. `liste.at(-1)` zählt von hinten.

## Cheat sheet
**Generische Funktion:** `T` steht für den Typ, den TypeScript beim Aufruf selbst erkennt.
```ts
function doppelt<T>(wert: T): [T, T] {
  return [wert, wert];
}
doppelt('ha'); // [string, string]
```

## Manual
- [Generische Funktionen](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Array.at](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/at)
