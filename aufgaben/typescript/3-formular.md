---
titel: Das strenge Formular
---
Ein Formular soll sagen, welche Felder leer sind. Die Fehlerliste darf nur Felder kennen, die im Formular wirklich vorkommen.

Leg den Typ `Fehler<T>` an: gleiche Schlüssel wie `T`, jeder optional, jeder ein Text. Dann schreib `pruefe(formular)`. Leere Felder bekommen die Meldung `'fehlt'`.

## Start
```ts
type Fehler<T> = any;

function pruefe<T extends Record<string, string>>(formular: T): Fehler<T> {
  return {};
}
```

## Lösung
```ts
type Fehler<T> = { [Feld in keyof T]?: string };

function pruefe<T extends Record<string, string>>(formular: T): Fehler<T> {
  const fehler: Fehler<T> = {};
  for (const feld in formular) {
    if (formular[feld] === '') fehler[feld] = 'fehlt';
  }
  return fehler;
}
```

## Tests
- `pruefe({ name: 'Ada', mail: '' })` → `{ mail: 'fehlt' }`
- `pruefe({ name: '', mail: '' })` → `{ name: 'fehlt', mail: 'fehlt' }`
- `pruefe({ name: 'Ada' })` → `{}`

## Typprüfung
```ts
const meldung: string | undefined = pruefe({ mail: '' }).mail;
// @ts-expect-error
pruefe({ mail: '' }).telefon;
```

## Tipps
1. Ein Typ kann über die Schlüssel eines anderen Typs laufen: `[Feld in keyof T]`.
2. Ein `?` hinter der Klammer macht jedes Feld optional.
3. Mit `for (const feld in formular)` kennt TypeScript `feld` als Schlüssel von `T`.

## Spickzettel
**Mapped Type:** baut aus einem Typ einen neuen mit denselben Schlüsseln.
```ts
type Schalter<T> = { [Feld in keyof T]: boolean };
```
**Optional:** `?` heißt, das Feld darf fehlen.

## Handbuch
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
