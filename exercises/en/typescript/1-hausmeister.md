---
title: Maybe nobody's home
kind: bug
bug: Invisible Undefined Beetle
---
The caretaker is looking for the doorbell of an apartment. With empty apartments, the program falls down the stairs.

TypeScript has been saying so all along. Listen to it, and return `'Nobody home'` for empty apartments.

## Start
```ts
interface Tenant {
  name: string;
  apartment: number;
}

const house: Tenant[] = [
  { name: 'Mother Goose', apartment: 3 },
  { name: 'Mr. Fox', apartment: 7 },
];

function doorbell(apartment: number): string {
  const tenant = house.find((t) => t.apartment === apartment);
  return tenant.name;
}
```

## Solution
```ts
interface Tenant {
  name: string;
  apartment: number;
}

const house: Tenant[] = [
  { name: 'Mother Goose', apartment: 3 },
  { name: 'Mr. Fox', apartment: 7 },
];

function doorbell(apartment: number): string {
  const tenant = house.find((t) => t.apartment === apartment);
  return tenant?.name ?? 'Nobody home';
}
```

## Tests
- `doorbell(3)` → `'Mother Goose'`
- `doorbell(7)` → `'Mr. Fox'`
- `doorbell(99)` → `'Nobody home'`

## Hints
1. What does `find` return when it finds nothing?
2. With `?.` you only keep asking if there is something there.
3. `??` provides a fallback when the left side is `undefined` or `null`.

## Cheat sheet
**Optional chaining:** stops and gives you `undefined` instead of throwing an error.
```ts
user?.address?.city
```
**Fallback:** unlike `||`, `??` also accepts `0` and `''`.
```ts
const city = user?.city ?? 'unknown';
```

## Manual
- [Narrowing types](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Optional chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
