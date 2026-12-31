---
titel: Echo im Mondkrater
---
Du rufst in einen Krater, und der Krater ruft zurück. Je tiefer er ist, desto öfter.

Schreib `echo(wort, mal)`. Aus `echo('Huhu', 3)` wird `Huhu Huhu Huhu`, mit genau einem Leerzeichen dazwischen.

## Start
```lua
function echo(wort, mal)
  -- Dein Code
end

print(echo('Huhu', 3))
```

## Lösung
```lua
function echo(wort, mal)
  return string.rep(wort, mal, ' ')
end

print(echo('Huhu', 3))
```

## Tests
- `echo('Huhu', 3)` → `'Huhu Huhu Huhu'`
- `echo('Hallo', 1)` → `'Hallo'`
- `echo('Psst', 0)` → `''`

## Tipps
1. Für das Wiederholen gibt es etwas Fertiges in `string`.
2. `string.rep` nimmt als drittes Argument ein Trennzeichen.
3. Mit einer Schleife geht es auch: Sammle in einer Tabelle und nimm `table.concat(teile, ' ')`.

## Spickzettel
**Funktion:** endet mit `end`, geschweifte Klammern gibt es nicht.
```lua
function gruss(name)
  return 'Hallo ' .. name
end
```
**Zwei Punkte** kleben Texte aneinander. **string.rep** wiederholt sie.

## Handbuch
- [string.rep](https://www.lua.org/manual/5.4/manual.html#pdf-string.rep)
- [Funktionen](https://www.lua.org/manual/5.4/manual.html#3.4.11)
