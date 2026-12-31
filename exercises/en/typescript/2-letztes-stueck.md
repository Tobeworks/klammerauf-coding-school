---
title: The last piece
---
Of the cake, the deck of cards, the waiting list: we always want the last one, and TypeScript should know what it is.

Write `last(list)`. A list of numbers gives you a number, a list of texts gives you a text. If the list is empty, you get `undefined`.

## Start
```ts
function last(list: unknown[]): unknown {
  // Your code
}
```

## Solution
```ts
function last<T>(list: T[]): T | undefined {
  return list.at(-1);
}
```

## Tests
- `last([1, 2, 3])` → `3`
- `last(['Cake', 'Crumb'])` → `'Crumb'`
- `last([])` → `undefined`

## Type check
```ts
const someNumber: number | undefined = last([1, 2, 3]);
const someText: string | undefined = last(['a', 'b']);
// @ts-expect-error
const mixedUp: string | undefined = last([1, 2, 3]);
```

## Hints
1. Give the function a placeholder for the type: `last<T>`.
2. `T[]` goes in, `T | undefined` comes out.
3. `list.at(-1)` counts from the end.

## Cheat sheet
**Generic function:** `T` stands for the type that TypeScript works out by itself when you call it.
```ts
function double<T>(value: T): [T, T] {
  return [value, value];
}
double('ha'); // [string, string]
```

## Manual
- [Generic functions](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Array.at](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/at)
