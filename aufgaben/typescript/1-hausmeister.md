---
titel: Vielleicht ist keiner da
art: bug
kaefer: Unsichtbarer Undefinedkäfer
---
Der Hausmeister sucht die Klingel zu einer Wohnung. Bei leeren Wohnungen fällt das Programm die Treppe runter.

TypeScript hat es die ganze Zeit gesagt. Hör hin und gib bei leeren Wohnungen `'Niemand da'` zurück.

## Start
```ts
interface Mieter {
  name: string;
  wohnung: number;
}

const haus: Mieter[] = [
  { name: 'Frau Holle', wohnung: 3 },
  { name: 'Herr Nilsson', wohnung: 7 },
];

function klingel(wohnung: number): string {
  const mieter = haus.find((m) => m.wohnung === wohnung);
  return mieter.name;
}
```

## Lösung
```ts
interface Mieter {
  name: string;
  wohnung: number;
}

const haus: Mieter[] = [
  { name: 'Frau Holle', wohnung: 3 },
  { name: 'Herr Nilsson', wohnung: 7 },
];

function klingel(wohnung: number): string {
  const mieter = haus.find((m) => m.wohnung === wohnung);
  return mieter?.name ?? 'Niemand da';
}
```

## Tests
- `klingel(3)` → `'Frau Holle'`
- `klingel(7)` → `'Herr Nilsson'`
- `klingel(99)` → `'Niemand da'`

## Tipps
1. Was gibt `find` zurück, wenn es nichts findet?
2. Mit `?.` fragst du nur weiter, wenn etwas da ist.
3. `??` liefert einen Ersatzwert, wenn links `undefined` oder `null` steht.

## Spickzettel
**Optional Chaining:** bricht ab und ergibt `undefined`, statt einen Fehler zu werfen.
```ts
nutzer?.adresse?.stadt
```
**Ersatzwert:** anders als `||` lässt `??` auch `0` und `''` gelten.
```ts
const stadt = nutzer?.stadt ?? 'unbekannt';
```

## Handbuch
- [Typen eingrenzen](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Optional Chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
