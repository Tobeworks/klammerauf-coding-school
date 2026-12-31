---
title: Der Türsteher prüft
tower: 2
---
Aus dem Internet kommt irgendetwas, und das ist für TypeScript `unknown`. Ein Türsteher schaut nach, ob es wirklich ein Gast ist.

Schreib `istGast(etwas)`. Ein Gast ist ein Objekt mit einem `name`, der Text ist. Danach soll TypeScript das auch wissen.

## Start
```ts
interface Gast {
  name: string;
}

function istGast(etwas: unknown): boolean {
  return true;
}
```

## Solution
```ts
interface Gast {
  name: string;
}

function istGast(etwas: unknown): etwas is Gast {
  return typeof etwas === 'object' && etwas !== null && 'name' in etwas && typeof etwas.name === 'string';
}
```

## Tests
- `istGast({ name: 'Ada' })` → `true`
- `istGast({ name: 5 })` → `false`
- `istGast('Ada')` → `false`
- `istGast(null)` → `false`

## Type check
```ts
const post: unknown = { name: 'Ada' };
if (istGast(post)) {
  const gastName: string = post.name;
}
```

## Hints
1. `typeof etwas === 'object'` ist der Anfang. Vorsicht, das gilt auch für `null`.
2. `'name' in etwas` fragt, ob es das Feld gibt.
3. Der Rückgabetyp `etwas is Gast` sagt TypeScript, was ein `true` bedeutet.

## Cheat sheet
**Eigene Prüfung für Typen:**
```ts
function istText(x: unknown): x is string {
  return typeof x === 'string';
}
```
`unknown` ist das ehrliche `any`: Du musst erst prüfen, dann darfst du zugreifen.

## Manual
- [Type Predicates](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)
- [unknown](https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown)
