---
title: Die Kaffeekarte
tower: 2
---
Jeder Kaffee hat eine Sorte. Milch ist Geschmackssache und darf in der Bestellung fehlen.

Leg den Typ `Kaffee` an: `sorte` ist Text und Pflicht, `milch` ist wahr oder falsch und freiwillig. Dann schreib `bestellung(kaffee)`.

## Start
```ts
type Kaffee = any;

function bestellung(kaffee: Kaffee): string {
  return '';
}
```

## Solution
```ts
interface Kaffee {
  sorte: string;
  milch?: boolean;
}

function bestellung(kaffee: Kaffee): string {
  return kaffee.milch ? `${kaffee.sorte} mit Milch` : kaffee.sorte;
}
```

## Tests
- `bestellung({ sorte: 'Espresso' })` → `'Espresso'`
- `bestellung({ sorte: 'Filter', milch: true })` → `'Filter mit Milch'`
- `bestellung({ sorte: 'Mokka', milch: false })` → `'Mokka'`

## Type check
```ts
const ohneMilch: Kaffee = { sorte: 'Espresso' };
// @ts-expect-error
const ohneSorte: Kaffee = { milch: true };
```

## Hints
1. Ein `interface` zählt die Felder mit ihren Typen auf.
2. Ein `?` hinter dem Namen macht ein Feld freiwillig.
3. Fehlt `milch`, ist es `undefined` und gilt in einer Bedingung als falsch.

## Cheat sheet
**Freiwilliges Feld:**
```ts
interface Tee {
  sorte: string;
  zucker?: number;
}
```
`zucker` ist damit `number | undefined`.

## Manual
- [Optionale Felder](https://www.typescriptlang.org/docs/handbook/2/objects.html#optional-properties)
