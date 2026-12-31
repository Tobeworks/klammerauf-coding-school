---
title: The sticky note
tower: 2
---
The oracle thinks long and hard about every question, even if you asked it just a moment ago. Give it a sticky note.

Write `remember(ask)`. It returns a function that gives the same answers but really asks only once per value.

## Start
```js
function remember(ask) {
  return (value) => ask(value);
}
```

## Solution
```js
function remember(ask) {
  const note = new Map();
  return (value) => {
    if (!note.has(value)) note.set(value, ask(value));
    return note.get(value);
  };
}
```

## Tests
- `remember((x) => x * 2)(4)` → `8`
- `(() => { let questions = 0; const oracle = remember((x) => { questions++; return x * 2; }); oracle(2); oracle(2); oracle(3); return questions; })()` → `2`
- `(() => { let questions = 0; const oracle = remember(() => { questions++; return undefined; }); oracle(1); oracle(1); return questions; })()` → `1`

## Hints
1. The note belongs in the outer function so that it survives between calls.
2. A `Map` remembers an answer for every value: `set`, `get` and `has`.
3. Ask with `has`, not for the content. `undefined` is an answer too.

## Cheat sheet
**Map:** like an object, but any value can be a key.
```js
const note = new Map();
note.set(2, 'two');
note.has(2);  // true
note.get(2);  // 'two'
```

## Manual
- [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
