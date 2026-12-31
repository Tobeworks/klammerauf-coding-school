---
title: Double socks
tower: 2
---
Some socks are in the drawer more than once. Keep only one of each color, in the order in which they show up.

Write `withoutDuplicates(socks)`.

## Start
```js
function withoutDuplicates(socks) {
  // Your code
}

console.log(withoutDuplicates(['red', 'blue', 'red']));
```

## Solution
```js
function withoutDuplicates(socks) {
  return [...new Set(socks)];
}

console.log(withoutDuplicates(['red', 'blue', 'red']));
```

## Tests
- `withoutDuplicates(['red', 'blue', 'red'])` → `['red', 'blue']`
- `withoutDuplicates(['green', 'green', 'green'])` → `['green']`
- `withoutDuplicates([])` → `[]`

## Hints
1. You can fill a new list and ask with `includes` whether the color is already in it.
2. There is something that never holds duplicates by nature: a `Set`.
3. `[...set]` turns the set back into a list.

## Cheat sheet
**Set:** a collection without duplicates that remembers the order.
```js
const colors = new Set(['red', 'red']);
colors.size;  // 1
[...colors];  // ['red']
```

## Manual
- [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
- [includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)
