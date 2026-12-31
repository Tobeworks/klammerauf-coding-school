## Zehn kommt vor neun
Drei Zahlen, einmal sortiert. In welcher Reihenfolge stehen sie danach?
```js
console.log([10, 9, 1].sort());
```
```ausgabe
[1, 10, 9]
```
Ohne Angabe vergleicht `sort()` alles als Text, und „10“ kommt im Alphabet vor „9“. Für Zahlen brauchst du `sort((a, b) => a - b)`.

## Fast drei Zehntel
Das müsste doch stimmen, oder?
```js
console.log(0.1 + 0.2 === 0.3);
console.log((0.1 + 0.2).toFixed(2));
```
```ausgabe
false
0.30
```
Computer rechnen Kommazahlen im Zweiersystem, dort hat 0.1 unendlich viele Stellen. Es bleibt ein winziger Rest. Mit Geld rechnest du deshalb besser in Cent.

## Das Nichts ist ein Objekt
Welchen Typ hat `null`?
```js
console.log(typeof null, typeof undefined);
```
```ausgabe
object undefined
```
Das ist ein Fehler aus der ersten JavaScript-Version von 1995. Ihn zu beheben würde zu viele alte Webseiten kaputt machen, also bleibt er. Prüf lieber mit `wert === null`.

## Der übereifrige Helfer
Aus drei Texten sollen drei Zahlen werden. Klappt das?
```js
console.log(['1', '2', '3'].map(parseInt));
```
```ausgabe
[1, NaN, NaN]
```
`map` gibt auch den Index mit, und `parseInt` hält ihn für das Zahlensystem. „2“ im Einersystem gibt es nicht. `map(Number)` macht, was du meinst.

## Konstant ist nicht eingefroren
Darf man das bei einer Konstanten?
```js
const dose = ['Zimt'];
dose.push('Schoko');
console.log(dose);
```
```ausgabe
["Zimt", "Schoko"]
```
`const` schützt nur den Namen: `dose` zeigt immer auf dieselbe Liste. Ihr Inhalt darf sich ändern. Wer das nicht will, nimmt `Object.freeze(dose)`.
