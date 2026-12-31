---
title: The strict form
---
A form should tell you which fields are empty. The list of errors may only know fields that really exist in the form.

Create the type `Errors<T>`: the same keys as `T`, each one optional, each one text. Then write `validate(form)`. Empty fields get the message `'missing'`.

## Start
```ts
type Errors<T> = any;

function validate<T extends Record<string, string>>(form: T): Errors<T> {
  return {};
}
```

## Solution
```ts
type Errors<T> = { [Field in keyof T]?: string };

function validate<T extends Record<string, string>>(form: T): Errors<T> {
  const errors: Errors<T> = {};
  for (const field in form) {
    if (form[field] === '') errors[field] = 'missing';
  }
  return errors;
}
```

## Tests
- `validate({ name: 'Ada', mail: '' })` → `{ mail: 'missing' }`
- `validate({ name: '', mail: '' })` → `{ name: 'missing', mail: 'missing' }`
- `validate({ name: 'Ada' })` → `{}`

## Type check
```ts
const message: string | undefined = validate({ mail: '' }).mail;
// @ts-expect-error
validate({ mail: '' }).phone;
```

## Hints
1. A type can loop over the keys of another type: `[Field in keyof T]`.
2. A `?` after the bracket makes every field optional.
3. With `for (const field in form)` TypeScript knows `field` as a key of `T`.

## Cheat sheet
**Mapped type:** builds a new type with the same keys as another one.
```ts
type Switches<T> = { [Field in keyof T]: boolean };
```
**Optional:** `?` means the field may be missing.

## Manual
- [Mapped types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
