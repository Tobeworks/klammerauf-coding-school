---
titel: Staub bleibt liegen
art: bug
kaefer: Lückenhüpfer
---
Der Putzroboter soll jeden `'Staub'` aus der Liste werfen. Liegen zwei Häufchen nebeneinander, übersieht er eins.

Finde heraus, warum er hüpft. Zurück kommt die aufgeräumte Liste.

## Start
```lua
function putzen(liste)
  for i = 1, #liste do
    if liste[i] == 'Staub' then
      table.remove(liste, i)
    end
  end
  return liste
end

print(#putzen({ 'Stein', 'Staub', 'Staub', 'Fahne' }))
```

## Lösung
```lua
function putzen(liste)
  for i = #liste, 1, -1 do
    if liste[i] == 'Staub' then
      table.remove(liste, i)
    end
  end
  return liste
end

print(#putzen({ 'Stein', 'Staub', 'Staub', 'Fahne' }))
```

## Tests
- `putzen({ 'Stein', 'Staub', 'Staub', 'Fahne' })` → `{ 'Stein', 'Fahne' }`
- `putzen({ 'Staub', 'Staub', 'Staub' })` → `{}`
- `putzen({ 'Fahne' })` → `{ 'Fahne' }`

## Tipps
1. Was passiert mit den Elementen dahinter, wenn du eins entfernst? Achte im Debugger auf die Nummern.
2. Alles rückt eins nach vorn, `i` geht aber trotzdem weiter. So wird ein Element übersprungen.
3. Lauf von hinten nach vorn: `for i = #liste, 1, -1 do`.

## Spickzettel
**table.remove(liste, i)** nimmt ein Element heraus, alles dahinter rückt auf.

**Zählschleife:** Start, Ende, Schrittweite.
```lua
for i = 10, 1, -1 do
  print(i)
end
```

## Handbuch
- [table.remove](https://www.lua.org/manual/5.4/manual.html#pdf-table.remove)
- [Die for-Schleife](https://www.lua.org/manual/5.4/manual.html#3.3.5)
