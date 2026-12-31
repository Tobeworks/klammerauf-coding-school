---
titel: Jedem sein Zähler
---
Zwei Mondfahrzeuge zählen Krater, jedes für sich. Mit einer gemeinsamen Variable kämen sie sich in die Quere.

Schreib `zaehler()`. Die Funktion gibt eine neue Funktion zurück, und die liefert bei jedem Aufruf die nächste Zahl: 1, 2, 3. Jeder Zähler fängt für sich bei 1 an.

## Start
```lua
function zaehler()
  -- Dein Code
  return function() end
end

local rover = zaehler()
print(rover(), rover())
```

## Lösung
```lua
function zaehler()
  local stand = 0
  return function()
    stand = stand + 1
    return stand
  end
end

local rover = zaehler()
print(rover(), rover())
```

## Tests
- `(function() local z = zaehler(); return { z(), z(), z() } end)()` → `{ 1, 2, 3 }`
- `(function() local a, b = zaehler(), zaehler(); a(); a(); return { a(), b() } end)()` → `{ 3, 1 }`

## Tipps
1. Die innere Funktion darf Variablen der äußeren benutzen, auch wenn die äußere längst fertig ist.
2. Leg `local stand = 0` in `zaehler` an, aber vor der inneren Funktion.
3. `+=` gibt es in Lua nicht. Schreib `stand = stand + 1`.

## Spickzettel
**Closure:** eine Funktion, die sich ihre Umgebung merkt.
```lua
function begruesser(wort)
  return function(name)
    return wort .. ' ' .. name
  end
end
```
**local** nicht vergessen, sonst ist die Variable für alle sichtbar.

## Handbuch
- [Sichtbarkeit und Closures](https://www.lua.org/manual/5.4/manual.html#3.5)
