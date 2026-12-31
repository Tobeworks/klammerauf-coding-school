---
title: The coffee menu
tower: 2
---
Every coffee has a kind. Milk is a matter of taste and may be left out of the order.

Create the type `Coffee`: `kind` is text and required, `milk` is true or false and optional. Then write `order(coffee)`.

## Start
```ts
type Coffee = any;

function order(coffee: Coffee): string {
  return '';
}
```

## Solution
```ts
interface Coffee {
  kind: string;
  milk?: boolean;
}

function order(coffee: Coffee): string {
  return coffee.milk ? `${coffee.kind} with milk` : coffee.kind;
}
```

## Tests
- `order({ kind: 'Espresso' })` → `'Espresso'`
- `order({ kind: 'Filter', milk: true })` → `'Filter with milk'`
- `order({ kind: 'Mocha', milk: false })` → `'Mocha'`

## Type check
```ts
const withoutMilk: Coffee = { kind: 'Espresso' };
// @ts-expect-error
const withoutKind: Coffee = { milk: true };
```

## Hints
1. An `interface` lists the fields with their types.
2. A `?` after the name makes a field optional.
3. If `milk` is missing, it is `undefined` and counts as false in a condition.

## Cheat sheet
**Optional field:**
```ts
interface Tea {
  kind: string;
  sugar?: number;
}
```
This makes `sugar` a `number | undefined`.

## Manual
- [Optional properties](https://www.typescriptlang.org/docs/handbook/2/objects.html#optional-properties)
