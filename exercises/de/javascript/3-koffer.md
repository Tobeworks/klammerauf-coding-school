---
title: Koffer im Koffer
---
Jemand hat Koffer in Koffer in Koffer gepackt. Am Ende soll alles nebeneinander auf dem Bett liegen.

Schreib `auspacken(koffer)`. Listen in Listen werden zu einer flachen Liste, egal wie tief sie stecken. Bitte ohne `flat()`, das wäre geschummelt.

## Start
```js
function auspacken(koffer) {
  const bett = [];
  // Dein Code
  return bett;
}
```

## Solution
```js
function auspacken(koffer) {
  const bett = [];
  for (const ding of koffer) {
    if (Array.isArray(ding)) {
      bett.push(...auspacken(ding));
    } else {
      bett.push(ding);
    }
  }
  return bett;
}
```

## Tests
- `auspacken(['Hut', ['Socke', 'Hemd']])` → `['Hut', 'Socke', 'Hemd']`
- `auspacken([1, [2, [3, [4]]]])` → `[1, 2, 3, 4]`
- `auspacken([[], [[]]])` → `[]`

## Hints
1. Es gibt zwei Fälle: Das Ding ist selbst ein Koffer, oder es ist keiner.
2. `Array.isArray(ding)` sagt dir, welcher Fall es ist.
3. Für einen Koffer rufst du `auspacken` noch einmal auf und legst das Ergebnis mit `...` dazu.

## Cheat sheet
**Rekursion:** Eine Funktion ruft sich selbst mit einem kleineren Problem auf. Sie braucht einen Fall, der ohne weiteren Aufruf endet.

**Spread beim push:** legt jedes Element einzeln dazu.
```js
liste.push(...andereListe);
```
Im Debugger siehst du die Aufrufe wandern: Die Variablen gehören immer zum gerade offenen Koffer.

## Manual
- [Rekursion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions#recursion)
- [Array.isArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)
