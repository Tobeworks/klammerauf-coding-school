---
title: Only the new bits, please
tower: 2
---
When you move house, you only want to report the new address, not type in your whole life again.

Write `change(original, updates)` for any object at all. `updates` may only contain fields that exist in the original, and the original stays untouched.

## Start
```ts
function change<T>(original: T, updates: T): T {
  return original;
}
```

## Solution
```ts
function change<T>(original: T, updates: Partial<NoInfer<T>>): T {
  return { ...original, ...updates };
}
```

## Tests
- `change({ name: 'Ada', city: 'London' }, { city: 'Mainz' })` → `{ name: 'Ada', city: 'Mainz' }`
- `(() => { const old = { a: 1, b: 2 }; change(old, { a: 9 }); return old; })()` → `{ a: 1, b: 2 }`

## Type check
```ts
const move: { name: string; city: string } = change({ name: 'Ada', city: 'London' }, { city: 'Mainz' });
// @ts-expect-error
change({ name: 'Ada', city: 'London' }, { city: 5 });
```

## Hints
1. `Partial<T>` is `T` with every field allowed to be missing.
2. You layer two objects with `{ ...a, ...b }`. The right one wins.
3. If TypeScript guesses `T` from the wrong argument, `Partial<NoInfer<T>>` helps.

## Cheat sheet
**Everything optional:** `Partial<T>`

**Layering:** this creates a new object.
```ts
{ ...{ a: 1, b: 2 }, ...{ b: 9 } }  // { a: 1, b: 9 }
```
**NoInfer:** this argument has no say when TypeScript guesses `T`.

## Manual
- [Partial](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)
- [NoInfer](https://www.typescriptlang.org/docs/handbook/utility-types.html#noinfertype)
