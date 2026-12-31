---
title: The forgotten guest
kind: bug
bug: Common Fencepost Beetle
---
The function counts how many people are coming to the party. Sadly, the last guest on the list never gets a slice of cake.

Find the bug. A hint: the debugger shows you at which `i` the loop stops.

## Start
```js
function countGuests(groups) {
  let sum = 0;
  for (let i = 0; i < groups.length - 1; i++) {
    sum += groups[i];
  }
  return sum;
}
```

## Solution
```js
function countGuests(groups) {
  let sum = 0;
  for (const group of groups) {
    sum += group;
  }
  return sum;
}
```

## Tests
- `countGuests([2, 4, 1])` → `7`
- `countGuests([3])` → `3`
- `countGuests([])` → `0`

## Hints
1. Watch the last round of the loop in the debugger. Which element is missing?
2. The last element has the index `length - 1`. With `<`, it should still get its turn.
3. With `for (const group of groups)` this bug can't happen in the first place.

## Cheat sheet
**With an index:** runs as long as `i` is smaller than the length.
```js
for (let i = 0; i < list.length; i++) { … }
```
**Without an index:** takes one element after the other.
```js
for (const element of list) { … }
```

## Manual
- [for…of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)
- [Array.length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length)
