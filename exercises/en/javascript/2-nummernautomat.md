---
title: The ticket machine
---
At the bakery, everyone takes a number. Two bakeries, two machines, and neither may mess with the other one's counter.

Write `machine(start)`. It returns a new function that hands out the next number on every call.

## Start
```js
function machine(start) {
  // Your code
}
```

## Solution
```js
function machine(start) {
  let number = start;
  return () => {
    const drawn = number;
    number += 1;
    return drawn;
  };
}
```

## Tests
- `machine(7)()` → `7`
- `(() => { const draw = machine(1); draw(); draw(); return draw(); })()` → `3`
- `(() => { const a = machine(1); const b = machine(50); a(); return [a(), b()]; })()` → `[2, 50]`

## Hints
1. You don't return a number, you return a function: `return () => { … }`.
2. The inner function may read and change the variables of the outer one.
3. Remember the current number, then count up and return the one you remembered.

## Cheat sheet
**Closure:** a function keeps access to the variables around the place where it was created. Every call of the outer function creates new ones.
```js
function keeper() {
  let value = 0;
  return () => value;
}
```

## Manual
- [Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
