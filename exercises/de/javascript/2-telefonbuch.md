---
title: Das umgedrehte Telefonbuch
tower: 2
---
Das Telefon klingelt, du siehst nur die Nummer. Dein Telefonbuch ist aber nach Namen sortiert. Wie unpraktisch.

Schreib `umdrehen(buch)`: Aus Name und Nummer wird Nummer und Name.

## Start
```js
function umdrehen(buch) {
  // Dein Code
}

console.log(umdrehen({ Ada: 12, Linus: 34 }));
```

## Solution
```js
function umdrehen(buch) {
  return Object.fromEntries(Object.entries(buch).map(([name, nummer]) => [nummer, name]));
}

console.log(umdrehen({ Ada: 12, Linus: 34 }));
```

## Tests
- `umdrehen({ Ada: 12, Linus: 34 })` → `{ 12: 'Ada', 34: 'Linus' }`
- `umdrehen({ Pizza: 'P1' })` → `{ P1: 'Pizza' }`
- `umdrehen({})` → `{}`

## Hints
1. `Object.entries(buch)` macht aus dem Objekt eine Liste von Paaren.
2. In einer Schleife geht es auch: `for (const [name, nummer] of Object.entries(buch))`.
3. `Object.fromEntries(paare)` baut aus Paaren wieder ein Objekt.

## Cheat sheet
**Objekt und Paare:**
```js
Object.entries({ a: 1 });         // [['a', 1]]
Object.fromEntries([['a', 1]]);   // { a: 1 }
```
**Paar auspacken:** `const [name, nummer] = paar;`

## Manual
- [Object.entries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries)
- [Object.fromEntries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries)
