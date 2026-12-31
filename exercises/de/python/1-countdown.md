---
title: Drei, zwei, eins
tower: 2
---
Die Rakete steht bereit. Jemand muss nur noch rückwärts zählen.

Schreib `countdown(n)`. Heraus kommt eine Liste von `n` bis 1, und ganz am Ende steht `"Start!"`.

## Start
```python
def countdown(n):
    pass  # Dein Code


print(countdown(3))
```

## Solution
```python
def countdown(n):
    return [*range(n, 0, -1), "Start!"]


print(countdown(3))
```

## Tests
- `countdown(3)` → `[3, 2, 1, "Start!"]`
- `countdown(1)` → `[1, "Start!"]`
- `countdown(0)` → `["Start!"]`

## Hints
1. `range` kann auch rückwärts: Anfang, Ende, Schrittweite.
2. Das Ende gehört bei `range` nie dazu. Für die 1 als letzte Zahl ist das Ende also 0.
3. `list(range(n, 0, -1))` macht eine Liste daraus, `append` hängt den Start an.

## Cheat sheet
**range(anfang, ende, schritt):** Das Ende ist nicht dabei.
```python
list(range(5, 0, -2))  # [5, 3, 1]
```

## Manual
- [range](https://docs.python.org/3/library/stdtypes.html#range)
