---
title: The column picker
---
From a list of people we only want the names. Or only the ages. A typo in the field name should already show up in the editor.

Write `pluck(list, field)`. TypeScript should only allow fields that exist, and return the matching type.

## Start
```ts
function pluck(list: any[], field: string): any[] {
  return [];
}
```

## Solution
```ts
function pluck<T, K extends keyof T>(list: T[], field: K): T[K][] {
  return list.map((entry) => entry[field]);
}
```

## Tests
- `pluck([{ name: 'Ada', age: 36 }, { name: 'Alan', age: 41 }], 'name')` → `['Ada', 'Alan']`
- `pluck([{ name: 'Ada', age: 36 }, { name: 'Alan', age: 41 }], 'age')` → `[36, 41]`

## Type check
```ts
const ages: number[] = pluck([{ name: 'Ada', age: 36 }], 'age');
// @ts-expect-error
pluck([{ name: 'Ada', age: 36 }], 'shoeSize');
// @ts-expect-error
const wrong: number[] = pluck([{ name: 'Ada', age: 36 }], 'name');
```

## Hints
1. You need two placeholders: one for the entry, one for the field.
2. `K extends keyof T` means: `K` is one of the keys of `T`.
3. The type of the field is `T[K]`. A list of those is `T[K][]`.

## Cheat sheet
**keyof:** all keys of a type as a union.
```ts
type Field = keyof { name: string; age: number }; // 'name' | 'age'
```
**Indexed access type:** the type behind a key.
```ts
type Age = Person['age']; // number
```

## Manual
- [keyof](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html)
- [Indexed access types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
