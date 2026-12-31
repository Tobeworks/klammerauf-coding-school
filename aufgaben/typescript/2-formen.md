---
titel: Runde Sache, eckige Sache
---
Ein Maler rechnet nach Fläche ab. Er streicht Kreise und Rechtecke, und jede Form bringt andere Maße mit.

Leg den Typ `Form` an. Ein Kreis hat `art: 'kreis'` und `radius`, ein Rechteck hat `art: 'rechteck'`, `breite` und `hoehe`. Dann schreib `flaeche(form)`.

## Start
```ts
type Form = any;

function flaeche(form: Form): number {
  return 0;
}
```

## Lösung
```ts
type Form =
  | { art: 'kreis'; radius: number }
  | { art: 'rechteck'; breite: number; hoehe: number };

function flaeche(form: Form): number {
  switch (form.art) {
    case 'kreis':
      return Math.PI * form.radius ** 2;
    case 'rechteck':
      return form.breite * form.hoehe;
  }
}
```

## Tests
- `flaeche({ art: 'rechteck', breite: 3, hoehe: 4 })` → `12`
- `Math.round(flaeche({ art: 'kreis', radius: 10 }))` → `314`

## Typprüfung
```ts
// @ts-expect-error
const kaputteForm: Form = { art: 'kreis', breite: 3 };
```

## Tipps
1. Schreib zwei Objekttypen und verbinde sie mit `|`.
2. Beide haben das Feld `art`, aber mit unterschiedlichem festem Text. Daran erkennt TypeScript die Form.
3. In `case 'kreis':` weiß TypeScript, dass es `radius` gibt.

## Spickzettel
**Unterscheidbare Union:** ein gemeinsames Feld mit festem Wert verrät, welche Variante vorliegt.
```ts
type Nachricht =
  | { typ: 'text'; inhalt: string }
  | { typ: 'bild'; url: string };

if (nachricht.typ === 'bild') nachricht.url;
```
`any` schaltet die Prüfung ab. Hier wäre es also die falsche Freundschaft.

## Handbuch
- [Unterscheidbare Unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)
