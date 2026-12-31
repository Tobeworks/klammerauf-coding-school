---
title: Die Schatzkarte
tower: 2
---
Auf der Karte steht `haus.keller.0`. Der Schatz liegt tief in einem Objekt, und manchmal endet der Weg im Nichts.

Schreib `folge(welt, weg)`. Führt der Weg nirgendwohin, kommt `undefined` heraus, ohne dass etwas kracht.

## Start
```js
function folge(welt, weg) {
  // Dein Code
}

console.log(folge({ haus: { keller: ['Gold'] } }, 'haus.keller.0'));
```

## Solution
```js
function folge(welt, weg) {
  let ort = welt;
  for (const schritt of weg.split('.')) {
    ort = ort?.[schritt];
  }
  return ort;
}

console.log(folge({ haus: { keller: ['Gold'] } }, 'haus.keller.0'));
```

## Tests
- `folge({ haus: { keller: ['Gold'] } }, 'haus.keller.0')` → `'Gold'`
- `folge({ insel: { palmen: 0 } }, 'insel.palmen')` → `0`
- `folge({}, 'wald.hoehle.truhe')` → `undefined`

## Hints
1. Zerleg den Weg mit `split` in einzelne Schritte.
2. Merk dir, wo du gerade stehst, und geh pro Schritt eine Ebene tiefer: `ort[schritt]`.
3. Mit `ort?.[schritt]` bleibst du ruhig stehen, wenn da nichts mehr ist.

## Cheat sheet
**Variabler Schlüssel:** `objekt[name]` statt `objekt.name`. Das klappt auch bei Listen mit `'0'`.

**Vorsichtig weiterfragen:**
```js
undefined?.['tuer'];  // undefined, kein Absturz
```

## Manual
- [Optional Chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
- [split](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split)
