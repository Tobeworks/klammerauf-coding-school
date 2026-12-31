## Zehn kommt vor neun
Drei Zahlen, einmal sortiert. In welcher Reihenfolge stehen sie danach?
```js
console.log([10, 9, 1].sort());
```
```ausgabe
[1, 10, 9]
```
Ohne Angabe vergleicht `sort()` alles als Text, und „10“ kommt im Alphabet vor „9“. Für Zahlen brauchst du `sort((a, b) => a - b)`.

### Jetzt du
Sortier die Zahlen richtig, die größte zuerst.
```js
const zahlen = [10, 9, 200];
console.log(zahlen.sort());
```
```ausgabe
[200, 10, 9]
```
```loesung
const zahlen = [10, 9, 200];
console.log(zahlen.sort((a, b) => b - a));
```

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

### Jetzt du
Rechne in Cent und erst am Ende zurück in Euro. Dann stimmt die Summe genau.
```js
const kaugummi = 0.1;
const lakritz = 0.2;
console.log(kaugummi + lakritz);
```
```ausgabe
0.3
```
```loesung
const kaugummi = 0.1;
const lakritz = 0.2;
console.log((kaugummi * 100 + lakritz * 100) / 100);
```

## Das Nichts ist ein Objekt
Welchen Typ hat `null`?
```js
console.log(typeof null, typeof undefined);
```
```ausgabe
object undefined
```
Das ist ein Fehler aus der ersten JavaScript-Version von 1995. Ihn zu beheben würde zu viele alte Webseiten kaputt machen, also bleibt er. Prüf lieber mit `wert === null`.

### Jetzt du
`art` soll `null` erkennen und beim Namen nennen. Alles andere bleibt, wie es ist.
```js
const art = (wert) => typeof wert;

console.log(art(null), art('Keks'), art(7));
```
```ausgabe
null string number
```
```loesung
const art = (wert) => (wert === null ? 'null' : typeof wert);

console.log(art(null), art('Keks'), art(7));
```

## Der übereifrige Helfer
Aus drei Texten sollen drei Zahlen werden. Klappt das?
```js
console.log(['1', '2', '3'].map(parseInt));
```
```ausgabe
[1, NaN, NaN]
```
`map` gibt auch den Index mit, und `parseInt` hält ihn für das Zahlensystem. „2“ im Einersystem gibt es nicht. `map(Number)` macht, was du meinst.

### Jetzt du
Diesmal sind es Zahlen im Zweiersystem. Mach daraus normale Zahlen. `parseInt` kann das, du musst ihm nur selbst sagen, womit.
```js
console.log(['10', '11', '101'].map(parseInt));
```
```ausgabe
[2, 3, 5]
```
```loesung
console.log(['10', '11', '101'].map((text) => parseInt(text, 2)));
```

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

### Jetzt du
Die Kopie ist gar keine. Sorg dafür, dass in `dose` nur Zimt bleibt.
```js
const dose = ['Zimt'];
const kopie = dose;
kopie.push('Schoko');
console.log(dose, kopie);
```
```ausgabe
["Zimt"] ["Zimt", "Schoko"]
```
```loesung
const dose = ['Zimt'];
const kopie = [...dose];
kopie.push('Schoko');
console.log(dose, kopie);
```
