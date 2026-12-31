---
title: Nur das Neue bitte
tower: 2
---
Wer umzieht, will nur die neue Adresse melden und nicht sein ganzes Leben neu eintippen.

Schreib `aendere(original, neu)` für jedes beliebige Objekt. `neu` darf nur Felder enthalten, die es im Original gibt, und das Original bleibt unberührt.

## Start
```ts
function aendere<T>(original: T, neu: T): T {
  return original;
}
```

## Solution
```ts
function aendere<T>(original: T, neu: Partial<NoInfer<T>>): T {
  return { ...original, ...neu };
}
```

## Tests
- `aendere({ name: 'Ada', ort: 'London' }, { ort: 'Mainz' })` → `{ name: 'Ada', ort: 'Mainz' }`
- `(() => { const alt = { a: 1, b: 2 }; aendere(alt, { a: 9 }); return alt; })()` → `{ a: 1, b: 2 }`

## Type check
```ts
const umzug: { name: string; ort: string } = aendere({ name: 'Ada', ort: 'London' }, { ort: 'Mainz' });
// @ts-expect-error
aendere({ name: 'Ada', ort: 'London' }, { ort: 5 });
```

## Hints
1. `Partial<T>` ist `T`, bei dem jedes Feld fehlen darf.
2. Zwei Objekte legst du mit `{ ...a, ...b }` übereinander. Das rechte gewinnt.
3. Rät TypeScript `T` aus dem falschen Argument, hilft `Partial<NoInfer<T>>`.

## Cheat sheet
**Alles freiwillig:** `Partial<T>`

**Übereinanderlegen:** Es entsteht ein neues Objekt.
```ts
{ ...{ a: 1, b: 2 }, ...{ b: 9 } }  // { a: 1, b: 9 }
```
**NoInfer:** Dieses Argument soll beim Erraten von `T` nicht mitreden.

## Manual
- [Partial](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)
- [NoInfer](https://www.typescriptlang.org/docs/handbook/utility-types.html#noinfertype)
