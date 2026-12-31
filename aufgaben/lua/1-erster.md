---
titel: Platz eins ist leer
art: bug
kaefer: Nullkäfer
---
Wer ist als Erstes auf dem Mond gelandet? Die Funktion soll den ersten Namen der Liste nennen, sie sagt aber immer nur `nil`.

Schau im Debugger, welche Nummern unter den Fächern stehen.

## Start
```lua
function erster(liste)
  return liste[0]
end

print(erster({ 'Neil', 'Buzz', 'Pete' }))
```

## Lösung
```lua
function erster(liste)
  return liste[1]
end

print(erster({ 'Neil', 'Buzz', 'Pete' }))
```

## Tests
- `erster({ 'Neil', 'Buzz', 'Pete' })` → `'Neil'`
- `erster({ 42 })` → `42`

## Tipps
1. Lua zählt anders als die meisten Sprachen.
2. Das erste Element hat die Nummer 1.

## Spickzettel
**Listen beginnen bei 1:** Das ist Absicht und kein Tippfehler.
```lua
local kekse = { 'Zimt', 'Schoko' }
print(kekse[1])       -- Zimt
print(kekse[#kekse])  -- Schoko
```
**#liste** ist die Länge. Was es nicht gibt, ist `nil`, und zwar ohne Fehlermeldung.

## Handbuch
- [Tabellen anlegen](https://www.lua.org/manual/5.4/manual.html#3.4.9)
- [Der Längenoperator](https://www.lua.org/manual/5.4/manual.html#3.4.7)
