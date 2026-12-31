---
titel: Der Nummernautomat
---
Beim Bäcker zieht jeder eine Nummer. Zwei Bäckereien, zwei Automaten, und keiner darf dem anderen ins Zählwerk pfuschen.

Schreib `automat(start)`. Die Funktion gibt eine neue Funktion zurück, die bei jedem Aufruf die nächste Nummer liefert.

## Start
```js
function automat(start) {
  // Dein Code
}
```

## Lösung
```js
function automat(start) {
  let nummer = start;
  return () => {
    const gezogen = nummer;
    nummer += 1;
    return gezogen;
  };
}
```

## Tests
- `automat(7)()` → `7`
- `(() => { const zieh = automat(1); zieh(); zieh(); return zieh(); })()` → `3`
- `(() => { const a = automat(1); const b = automat(50); a(); return [a(), b()]; })()` → `[2, 50]`

## Tipps
1. Du gibst keine Zahl zurück, sondern eine Funktion: `return () => { … }`.
2. Die innere Funktion darf Variablen der äußeren lesen und ändern.
3. Merk dir die aktuelle Nummer, zähl dann hoch und gib die gemerkte zurück.

## Spickzettel
**Closure:** Eine Funktion behält Zugriff auf die Variablen, in deren Nähe sie entstanden ist. Jeder Aufruf der äußeren Funktion legt neue an.
```js
function merker() {
  let wert = 0;
  return () => wert;
}
```

## Handbuch
- [Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
