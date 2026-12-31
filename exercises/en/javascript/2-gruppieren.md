---
title: Sorting machine
---
Things are lying all over the warehouse. The sorting machine puts them into boxes by their first letter.

Write `sortThings(things)`. It returns an object: the letter is the key, and the value is a list of all matching things.

## Start
```js
function sortThings(things) {
  const boxes = {};
  // Your code
  return boxes;
}

console.log(sortThings(['Apple', 'Banana', 'Avocado']));
```

## Solution
```js
function sortThings(things) {
  const boxes = {};
  for (const thing of things) {
    const letter = thing[0];
    boxes[letter] ??= [];
    boxes[letter].push(thing);
  }
  return boxes;
}

console.log(sortThings(['Apple', 'Banana', 'Avocado']));
```

## Tests
- `sortThings(['Apple', 'Banana', 'Avocado'])` → `{ A: ['Apple', 'Avocado'], B: ['Banana'] }`
- `sortThings(['Pliers'])` → `{ P: ['Pliers'] }`
- `sortThings([])` → `{}`

## Hints
1. `thing[0]` gives you the first letter.
2. Before you can put something into a box, the box has to exist.
3. `boxes[letter] ??= []` only creates the list if it is still missing.

## Cheat sheet
**Dynamic key:** square brackets instead of a dot.
```js
boxes[letter] = [];
```
**Only set when empty:** `??=` acts on `null` and `undefined`.
```js
counter[word] ??= 0;
```
**Built in:** `Object.groupBy(list, (x) => …)` does exactly this in recent browsers.

## Manual
- [Assignment with ??=](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment)
- [Object.groupBy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy)
