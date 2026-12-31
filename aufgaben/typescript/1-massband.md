---
titel: Das Maßband
turm: 2
art: bug
kaefer: Schulterzuckender Längenkäfer
---
Das Maßband zählt Zeichen. Bei Wörtern klappt das, bei Zahlen kommt nur ein Schulterzucken heraus.

`1234` hat vier Ziffern. Hör auf TypeScript und bring dem Maßband Zahlen bei.

## Start
```ts
function laenge(wert: string | number): number {
  return wert.length;
}
```

## Lösung
```ts
function laenge(wert: string | number): number {
  if (typeof wert === 'number') return String(wert).length;
  return wert.length;
}
```

## Tests
- `laenge('Keks')` → `4`
- `laenge(1234)` → `4`
- `laenge(7)` → `1`

## Tipps
1. Was hat ein Text, das eine Zahl nicht hat?
2. `typeof wert === 'number'` unterscheidet die beiden Fälle.
3. Aus einer Zahl wird mit `String(wert)` ein Text.

## Spickzettel
**Typ eingrenzen:** Nach der Abfrage weiß TypeScript, was es vor sich hat.
```ts
if (typeof wert === 'string') {
  wert.toUpperCase();  // hier sicher Text
}
```

## Handbuch
- [Eingrenzen mit typeof](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#typeof-type-guards)
