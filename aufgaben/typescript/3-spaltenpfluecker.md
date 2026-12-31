---
titel: Der Spaltenpflücker
---
Aus einer Liste von Leuten wollen wir nur die Namen. Oder nur das Alter. Ein Tippfehler beim Feldnamen soll schon im Editor auffallen.

Schreib `pfluecke(liste, feld)`. TypeScript soll nur Felder erlauben, die es gibt, und den passenden Typ zurückgeben.

## Start
```ts
function pfluecke(liste: any[], feld: string): any[] {
  return [];
}
```

## Lösung
```ts
function pfluecke<T, K extends keyof T>(liste: T[], feld: K): T[K][] {
  return liste.map((eintrag) => eintrag[feld]);
}
```

## Tests
- `pfluecke([{ name: 'Ada', alter: 36 }, { name: 'Alan', alter: 41 }], 'name')` → `['Ada', 'Alan']`
- `pfluecke([{ name: 'Ada', alter: 36 }, { name: 'Alan', alter: 41 }], 'alter')` → `[36, 41]`

## Typprüfung
```ts
const alter: number[] = pfluecke([{ name: 'Ada', alter: 36 }], 'alter');
// @ts-expect-error
pfluecke([{ name: 'Ada', alter: 36 }], 'schuhgroesse');
// @ts-expect-error
const falsch: number[] = pfluecke([{ name: 'Ada', alter: 36 }], 'name');
```

## Tipps
1. Du brauchst zwei Platzhalter: einen für den Eintrag, einen für das Feld.
2. `K extends keyof T` heißt: `K` ist einer der Schlüssel von `T`.
3. Der Typ des Feldes heißt `T[K]`. Eine Liste davon ist `T[K][]`.

## Spickzettel
**keyof:** alle Schlüssel eines Typs als Union.
```ts
type Feld = keyof { name: string; alter: number }; // 'name' | 'alter'
```
**Zugriffstyp:** der Typ hinter einem Schlüssel.
```ts
type Alter = Person['alter']; // number
```

## Handbuch
- [keyof](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html)
- [Zugriffstypen](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
