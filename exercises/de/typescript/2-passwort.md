---
title: Das Geheimnis bleibt hier
tower: 2
---
Ein Profil soll öffentlich werden, das Passwort bitte nicht. Und TypeScript soll wissen, dass es weg ist.

Schreib `oeffentlich(nutzer)`. Im Ergebnis fehlt `passwort`, im Wert und im Typ.

## Start
```ts
interface Nutzer {
  name: string;
  alter: number;
  passwort: string;
}

function oeffentlich(nutzer: Nutzer): Nutzer {
  return nutzer;
}
```

## Solution
```ts
interface Nutzer {
  name: string;
  alter: number;
  passwort: string;
}

function oeffentlich(nutzer: Nutzer): Omit<Nutzer, 'passwort'> {
  const { passwort, ...rest } = nutzer;
  return rest;
}
```

## Tests
- `oeffentlich({ name: 'Ada', alter: 36, passwort: 'geheim' })` → `{ name: 'Ada', alter: 36 }`
- `oeffentlich({ name: 'Alan', alter: 41, passwort: '' })` → `{ name: 'Alan', alter: 41 }`

## Type check
```ts
const alterAda: number = oeffentlich({ name: 'Ada', alter: 36, passwort: 'x' }).alter;
// @ts-expect-error
oeffentlich({ name: 'Ada', alter: 36, passwort: 'x' }).passwort;
```

## Hints
1. `Omit<Nutzer, 'passwort'>` ist ein Nutzer ohne dieses Feld.
2. Der Typ allein löscht nichts. Der Wert muss auch wirklich weg.
3. `const { passwort, ...rest } = nutzer;` trennt ein Feld vom Rest.

## Cheat sheet
**Typen ableiten:**
```ts
Omit<Nutzer, 'passwort'>  // alles außer passwort
Pick<Nutzer, 'name'>      // nur name
```
**Rest beim Auspacken:** `const { a, ...rest } = objekt;`

## Manual
- [Omit](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)
- [Destrukturieren](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
