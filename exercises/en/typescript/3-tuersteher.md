---
title: The bouncer checks
tower: 2
---
Anything at all can come from the internet, and for TypeScript that is `unknown`. A bouncer checks whether it really is a guest.

Write `isGuest(something)`. A guest is an object with a `name` that is text. After that, TypeScript should know it too.

## Start
```ts
interface Guest {
  name: string;
}

function isGuest(something: unknown): boolean {
  return true;
}
```

## Solution
```ts
interface Guest {
  name: string;
}

function isGuest(something: unknown): something is Guest {
  return typeof something === 'object' && something !== null && 'name' in something && typeof something.name === 'string';
}
```

## Tests
- `isGuest({ name: 'Ada' })` → `true`
- `isGuest({ name: 5 })` → `false`
- `isGuest('Ada')` → `false`
- `isGuest(null)` → `false`

## Type check
```ts
const mail: unknown = { name: 'Ada' };
if (isGuest(mail)) {
  const guestName: string = mail.name;
}
```

## Hints
1. `typeof something === 'object'` is a start. Careful, that is also true for `null`.
2. `'name' in something` asks whether the field exists.
3. The return type `something is Guest` tells TypeScript what a `true` means.

## Cheat sheet
**Your own type check:**
```ts
function isText(x: unknown): x is string {
  return typeof x === 'string';
}
```
`unknown` is the honest `any`: you have to check first, then you may access it.

## Manual
- [Type predicates](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)
- [unknown](https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown)
