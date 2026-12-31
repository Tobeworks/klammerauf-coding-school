---
titel: Die ungeduldige Kasse
art: bug
kaefer: Ungeduldiger Promisekäfer
---
Die Kasse fragt jeden Preis beim Lager ab und soll dann die Summe nennen. Sie sagt aber immer `0`, egal was im Korb liegt.

Warum wartet sie nicht auf die Preise?

## Start
```js
const lager = { Brot: 3, Kaese: 5, Wein: 9 };
const frageLager = async (ware) => lager[ware];

async function kassiere(korb) {
  let summe = 0;
  korb.forEach(async (ware) => {
    summe += await frageLager(ware);
  });
  return summe;
}
```

## Lösung
```js
const lager = { Brot: 3, Kaese: 5, Wein: 9 };
const frageLager = async (ware) => lager[ware];

async function kassiere(korb) {
  const preise = await Promise.all(korb.map(frageLager));
  return preise.reduce((summe, preis) => summe + preis, 0);
}
```

## Tests
- `kassiere(['Brot', 'Kaese'])` → `8`
- `kassiere(['Wein', 'Wein', 'Brot'])` → `21`
- `kassiere([])` → `0`

## Tipps
1. `forEach` ignoriert, was die Funktion zurückgibt. Auch ein Promise.
2. Eine `for…of`-Schleife wartet bei `await` wirklich.
3. Schneller: alle Fragen gleichzeitig stellen, mit `Promise.all(korb.map(…))`, danach addieren.

## Spickzettel
**Nacheinander warten:**
```js
for (const ware of korb) {
  const preis = await frageLager(ware);
}
```
**Gleichzeitig fragen:** `Promise.all` wartet auf alle und liefert die Ergebnisse in der richtigen Reihenfolge.
```js
const preise = await Promise.all(korb.map(frageLager));
```

## Handbuch
- [Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)
- [Array.forEach und async](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)
