---
title: The backwards phone book
tower: 2
---
The phone rings, and all you see is the number. But your phone book is sorted by name. How impractical.

Write `flip(book)`: name and number become number and name.

## Start
```js
function flip(book) {
  // Your code
}

console.log(flip({ Ada: 12, Linus: 34 }));
```

## Solution
```js
function flip(book) {
  return Object.fromEntries(Object.entries(book).map(([name, number]) => [number, name]));
}

console.log(flip({ Ada: 12, Linus: 34 }));
```

## Tests
- `flip({ Ada: 12, Linus: 34 })` → `{ 12: 'Ada', 34: 'Linus' }`
- `flip({ Pizza: 'P1' })` → `{ P1: 'Pizza' }`
- `flip({})` → `{}`

## Hints
1. `Object.entries(book)` turns the object into a list of pairs.
2. A loop works too: `for (const [name, number] of Object.entries(book))`.
3. `Object.fromEntries(pairs)` builds an object from pairs again.

## Cheat sheet
**Objects and pairs:**
```js
Object.entries({ a: 1 });         // [['a', 1]]
Object.fromEntries([['a', 1]]);   // { a: 1 }
```
**Unpacking a pair:** `const [name, number] = pair;`

## Manual
- [Object.entries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries)
- [Object.fromEntries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries)
