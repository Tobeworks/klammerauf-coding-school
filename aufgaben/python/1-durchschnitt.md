---
titel: Durchschnitt mit Knick
art: bug
kaefer: Abrundender Ganzzahlkäfer
---
Die Funktion soll Schulnoten mitteln. Heraus kommen aber glatte Zahlen, und ohne Noten kracht es.

Repariere beides. Für eine leere Liste ist der Durchschnitt `0`.

## Start
```python
def durchschnitt(noten):
    summe = 0
    for note in noten:
        summe += note
    return summe // len(noten)
```

## Lösung
```python
def durchschnitt(noten):
    if not noten:
        return 0
    return sum(noten) / len(noten)
```

## Tests
- `durchschnitt([1, 2])` → `1.5`
- `durchschnitt([2, 3, 4])` → `3.0`
- `durchschnitt([])` → `0`

## Tipps
1. Python hat zwei Arten zu teilen. Welche schneidet den Rest ab?
2. `//` rundet ab, `/` teilt genau.
3. Eine leere Liste gilt als falsch, also reicht `if not noten:`.

## Spickzettel
**Teilen:** `/` ergibt immer eine Kommazahl, `//` rundet ab, `%` ist der Rest.
```python
7 / 2   # 3.5
7 // 2  # 3
7 % 2   # 1
```
**Leer heißt falsch:** `[]`, `""`, `{}`, `0` und `None`.

## Handbuch
- [Rechnen in Python](https://docs.python.org/3/tutorial/introduction.html#numbers)
- [Was als falsch gilt](https://docs.python.org/3/library/stdtypes.html#truth-value-testing)
