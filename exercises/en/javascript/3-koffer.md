---
title: Suitcases in suitcases
---
Someone packed suitcases inside suitcases inside suitcases. In the end, everything should lie side by side on the bed.

Write `unpack(suitcase)`. Lists within lists become one flat list, no matter how deep they are. No `flat()` please, that would be cheating.

## Start
```js
function unpack(suitcase) {
  const bed = [];
  // Your code
  return bed;
}
```

## Solution
```js
function unpack(suitcase) {
  const bed = [];
  for (const thing of suitcase) {
    if (Array.isArray(thing)) {
      bed.push(...unpack(thing));
    } else {
      bed.push(thing);
    }
  }
  return bed;
}
```

## Tests
- `unpack(['Hat', ['Sock', 'Shirt']])` → `['Hat', 'Sock', 'Shirt']`
- `unpack([1, [2, [3, [4]]]])` → `[1, 2, 3, 4]`
- `unpack([[], [[]]])` → `[]`

## Hints
1. There are two cases: the thing is a suitcase itself, or it isn't.
2. `Array.isArray(thing)` tells you which case it is.
3. For a suitcase, call `unpack` again and add the result with `...`.

## Cheat sheet
**Recursion:** a function calls itself with a smaller problem. It needs a case that ends without another call.

**Spread with push:** adds every element individually.
```js
list.push(...otherList);
```
In the debugger you can watch the calls travel: the variables always belong to the suitcase that is open right now.

## Manual
- [Recursion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions#recursion)
- [Array.isArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)
