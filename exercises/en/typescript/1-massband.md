---
title: The tape measure
tower: 2
kind: bug
bug: Shrugging Length Beetle
---
The tape measure counts characters. That works for words, but for numbers all you get is a shrug.

`1234` has four digits. Listen to TypeScript and teach the tape measure about numbers.

## Start
```ts
function measure(value: string | number): number {
  return value.length;
}
```

## Solution
```ts
function measure(value: string | number): number {
  if (typeof value === 'number') return String(value).length;
  return value.length;
}
```

## Tests
- `measure('cake')` → `4`
- `measure(1234)` → `4`
- `measure(7)` → `1`

## Hints
1. What does text have that a number doesn't?
2. `typeof value === 'number'` tells the two cases apart.
3. `String(value)` turns a number into text.

## Cheat sheet
**Narrowing a type:** after the check, TypeScript knows what it is dealing with.
```ts
if (typeof value === 'string') {
  value.toUpperCase();  // definitely text here
}
```

## Manual
- [Narrowing with typeof](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#typeof-type-guards)
