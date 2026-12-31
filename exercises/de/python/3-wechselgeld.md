---
title: Wechselgeld
tower: 2
---
Der Automat soll mit möglichst wenigen Münzen herausgeben. Er kennt 200, 100, 50, 20, 10, 5, 2 und 1 Cent.

Schreib `wechselgeld(cent)`. Heraus kommt eine Liste der Münzen, die größte zuerst.

## Start
```python
MUENZEN = [200, 100, 50, 20, 10, 5, 2, 1]


def wechselgeld(cent):
    pass  # Dein Code


print(wechselgeld(80))
```

## Solution
```python
MUENZEN = [200, 100, 50, 20, 10, 5, 2, 1]


def wechselgeld(cent):
    ausgabe = []
    for muenze in MUENZEN:
        anzahl, cent = divmod(cent, muenze)
        ausgabe += [muenze] * anzahl
    return ausgabe


print(wechselgeld(80))
```

## Tests
- `wechselgeld(80)` → `[50, 20, 10]`
- `wechselgeld(40)` → `[20, 20]`
- `wechselgeld(388)` → `[200, 100, 50, 20, 10, 5, 2, 1]`
- `wechselgeld(0)` → `[]`

## Hints
1. Geh die Münzen von groß nach klein durch. Passt eine noch hinein?
2. Dieselbe Münze kann mehrmals passen, also `while` statt `if`.
3. Kürzer: `divmod(cent, muenze)` liefert Anzahl und Rest auf einmal.

## Cheat sheet
**Teilen mit Rest:**
```python
divmod(40, 20)  # (2, 0)
```
**Liste vervielfachen:** `[20] * 2` ergibt `[20, 20]`.

Immer die größte passende Münze zu nehmen, klappt bei Euro-Münzen, aber nicht bei jedem Geld der Welt.

## Manual
- [divmod](https://docs.python.org/3/library/functions.html#divmod)
