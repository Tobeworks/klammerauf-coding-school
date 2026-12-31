---
titel: Die ehrliche Vorratskammer
---
Fragt man nach einem Vorrat, den es nicht gibt, sagt Lua `nil`. Damit lässt sich schlecht rechnen. Die Kammer soll ehrlich 0 sagen.

Schreib `kammer()`. Zurück kommt eine leere Tabelle, in der jeder unbekannte Vorrat 0 ist. Gespeicherte Werte funktionieren ganz normal.

## Start
```lua
function kammer()
  return {} -- Hier fehlt der Trick
end

local k = kammer()
print(k.kekse)
```

## Lösung
```lua
function kammer()
  return setmetatable({}, {
    __index = function()
      return 0
    end,
  })
end

local k = kammer()
print(k.kekse)
```

## Tests
- `kammer().kekse` → `0`
- `(function() local k = kammer(); k.tee = k.tee + 2; k.tee = k.tee + 3; return { k.tee, k.salz } end)()` → `{ 5, 0 }`
- `next(kammer())` → `nil`

## Tipps
1. Eine Tabelle kann eine zweite Tabelle mit Regeln bekommen, ihre Metatabelle.
2. `setmetatable(tabelle, regeln)` verbindet beide und gibt die Tabelle zurück.
3. Die Regel `__index` springt ein, wenn ein Schlüssel fehlt. Sie darf eine Funktion sein.

## Spickzettel
**Metatabelle:** Regeln für eine Tabelle.
```lua
local regeln = {
  __index = function(tabelle, schluessel)
    return schluessel .. ' fehlt'
  end,
}
local t = setmetatable({}, regeln)
print(t.salz)  -- salz fehlt
```

## Handbuch
- [Metatabellen](https://www.lua.org/manual/5.4/manual.html#2.4)
- [setmetatable](https://www.lua.org/manual/5.4/manual.html#pdf-setmetatable)
