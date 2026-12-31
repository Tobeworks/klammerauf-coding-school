---
title: Wer klopft da?
---
Unser Türsteher begrüßt jeden mit Namen. Kommt jemand ohne Namen, sagt er trotzdem etwas Nettes.

Schreib `begruesse(name)`. Mit Namen kommt `Hallo, Ada!` heraus, ohne Namen `Hallo, Fremder!`.

## Start
```js
function begruesse(name) {
  // Dein Code
}

console.log(begruesse('Ada'));
```

## Solution
```js
function begruesse(name = 'Fremder') {
  return `Hallo, ${name}!`;
}

console.log(begruesse('Ada'));
```

## Tests
- `begruesse('Ada')` → `'Hallo, Ada!'`
- `begruesse('Linus')` → `'Hallo, Linus!'`
- `begruesse()` → `'Hallo, Fremder!'`

## Hints
1. Vergiss das `return` nicht. Ohne gibt eine Funktion `undefined` zurück.
2. Ein Parameter darf einen Vorgabewert haben, direkt in der Klammer mit `=`.
3. Zwischen Backticks setzt du Werte mit `${…}` ein.

## Cheat sheet
**Vorgabewert:** greift, wenn das Argument fehlt oder `undefined` ist. Bei `null` greift er nicht.
```js
function kaffee(groesse = 'mittel') { … }
```
**Template-Literal:** Text mit eingesetzten Werten.
```js
`Ein ${groesse}er Kaffee`
```

## Manual
- [Vorgabewerte für Parameter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)
- [Template-Literale](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)
