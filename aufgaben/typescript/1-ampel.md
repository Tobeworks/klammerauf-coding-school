---
titel: Ampel mit Typen
---
Eine Ampel kennt drei Farben, nicht mehr. Ein beliebiger `string` ist dafür viel zu großzügig.

Leg den Typ `Farbe` so fest, dass nur `'rot'`, `'gelb'` und `'grün'` erlaubt sind. Dann schreib `naechste(farbe)`: Auf Rot folgt Grün, auf Grün folgt Gelb, auf Gelb folgt Rot.

## Start
```ts
type Farbe = string;

function naechste(farbe: Farbe): Farbe {
  return farbe;
}
```

## Lösung
```ts
type Farbe = 'rot' | 'gelb' | 'grün';

function naechste(farbe: Farbe): Farbe {
  const folge: Record<Farbe, Farbe> = { rot: 'grün', grün: 'gelb', gelb: 'rot' };
  return folge[farbe];
}
```

## Tests
- `naechste('rot')` → `'grün'`
- `naechste('grün')` → `'gelb'`
- `naechste('gelb')` → `'rot'`

## Typprüfung
```ts
// @ts-expect-error
const falscheFarbe: Farbe = 'lila';
```

## Tipps
1. Ein Typ darf aus festen Texten bestehen, getrennt mit `|`.
2. Für die Reihenfolge reicht ein Objekt, das jeder Farbe die nächste zuordnet.
3. `Record<Farbe, Farbe>` passt auf, dass du keine Farbe vergisst.

## Spickzettel
**Union aus Literalen:** nur genau diese Werte sind erlaubt.
```ts
type Richtung = 'links' | 'rechts';
```
**Record:** ein Objekt, das jeden Schlüssel haben muss.
```ts
const winkel: Record<Richtung, number> = { links: -90, rechts: 90 };
```

## Handbuch
- [Literal-Typen](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types)
- [Record](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)
