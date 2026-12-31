---
titel: Die stumme Ente
turm: 2
art: bug
kaefer: Vorlauter Ausrufekäfer
---
Im Stall ist eine Ente eingezogen, aber sie gibt keinen Ton von sich. TypeScript hätte das gemerkt, doch jemand hat ihm mit `!` den Mund verboten.

Gib der Ente ein `Quak` und sorg dafür, dass künftig kein Tier vergessen wird.

## Start
```ts
type Tier = 'hund' | 'katze' | 'ente';

const stimmen: Partial<Record<Tier, string>> = {
  hund: 'Wuff',
  katze: 'Miau',
};

function stimme(tier: Tier): string {
  return stimmen[tier]!;
}
```

## Lösung
```ts
type Tier = 'hund' | 'katze' | 'ente';

const stimmen: Record<Tier, string> = {
  hund: 'Wuff',
  katze: 'Miau',
  ente: 'Quak',
};

function stimme(tier: Tier): string {
  return stimmen[tier];
}
```

## Tests
- `stimme('hund')` → `'Wuff'`
- `stimme('katze')` → `'Miau'`
- `stimme('ente')` → `'Quak'`

## Typprüfung
```ts
const immerText: string = stimmen.ente;
```

## Tipps
1. Das `!` behauptet: Hier ist sicher etwas da. Geprüft wird das nie.
2. `Partial` erlaubt, dass Einträge fehlen. Genau das willst du nicht.
3. `Record<Tier, string>` verlangt einen Eintrag für jedes Tier.

## Spickzettel
**Ausrufezeichen:** `wert!` nimmt `undefined` nur aus dem Typ, nicht aus dem Wert.

**Vollständig statt vielleicht:**
```ts
Record<Tier, string>           // alle müssen da sein
Partial<Record<Tier, string>>  // jeder darf fehlen
```

## Handbuch
- [Non-null Assertion](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#non-null-assertion-operator-postfix-)
- [Record](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)
