---
titel: Der vergessene Gast
art: bug
kaefer: Gemeiner Zaunpfahlkäfer
---
Die Funktion zählt, wie viele Leute zur Party kommen. Leider bekommt der letzte Gast auf der Liste nie ein Stück Kuchen.

Finde den Fehler. Tipp: Im Debugger siehst du, bei welchem `i` die Schleife aufhört.

## Start
```js
function zaehleGaeste(gruppen) {
  let summe = 0;
  for (let i = 0; i < gruppen.length - 1; i++) {
    summe += gruppen[i];
  }
  return summe;
}
```

## Lösung
```js
function zaehleGaeste(gruppen) {
  let summe = 0;
  for (const gruppe of gruppen) {
    summe += gruppe;
  }
  return summe;
}
```

## Tests
- `zaehleGaeste([2, 4, 1])` → `7`
- `zaehleGaeste([3])` → `3`
- `zaehleGaeste([])` → `0`

## Tipps
1. Schau im Debugger auf den letzten Schleifendurchlauf. Welches Element fehlt?
2. Das letzte Element hat den Index `length - 1`. Mit `<` darf es trotzdem noch drankommen.
3. Mit `for (const gruppe of gruppen)` kann dieser Fehler gar nicht erst passieren.

## Spickzettel
**Mit Index:** läuft, solange `i` kleiner als die Länge ist.
```js
for (let i = 0; i < liste.length; i++) { … }
```
**Ohne Index:** nimmt jedes Element der Reihe nach.
```js
for (const element of liste) { … }
```

## Handbuch
- [for…of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)
- [Array.length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length)
