---
titel: Rauf und wieder runter
---
Eine Treppe führt in die Mondstation: Stufe 1, 2, 3 und dann wieder 2, 1.

Schreib `treppe(n)` mit einer Coroutine. Zurück kommt eine Funktion, die bei jedem Aufruf die nächste Stufe liefert, damit `for stufe in treppe(3) do` funktioniert.

## Start
```lua
function treppe(n)
  return coroutine.wrap(function()
    -- Dein Code
    coroutine.yield(1)
  end)
end

for stufe in treppe(3) do
  print(stufe)
end
```

## Lösung
```lua
function treppe(n)
  return coroutine.wrap(function()
    for stufe = 1, n do
      coroutine.yield(stufe)
    end
    for stufe = n - 1, 1, -1 do
      coroutine.yield(stufe)
    end
  end)
end

for stufe in treppe(3) do
  print(stufe)
end
```

## Tests
- `(function() local t = {}; for s in treppe(3) do t[#t + 1] = s end; return t end)()` → `{ 1, 2, 3, 2, 1 }`
- `(function() local t = {}; for s in treppe(1) do t[#t + 1] = s end; return t end)()` → `{ 1 }`

## Tipps
1. `coroutine.yield(x)` gibt `x` heraus und hält an. Beim nächsten Aufruf geht es genau dort weiter.
2. Du brauchst zwei Schleifen: eine hoch bis `n`, eine zurück.
3. Die zweite beginnt bei `n - 1`, sonst steht die oberste Stufe doppelt da.

## Spickzettel
**Coroutine:** eine Funktion mit Pausentaste.
```lua
local naechster = coroutine.wrap(function()
  coroutine.yield('eins')
  coroutine.yield('zwei')
end)
print(naechster())  -- eins
print(naechster())  -- zwei
```
Eine `for … in`-Schleife ruft so eine Funktion auf, bis `nil` kommt.

## Handbuch
- [Coroutinen](https://www.lua.org/manual/5.4/manual.html#2.6)
- [coroutine.wrap](https://www.lua.org/manual/5.4/manual.html#pdf-coroutine.wrap)
