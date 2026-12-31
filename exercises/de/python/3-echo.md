---
title: Dreimal klingeln
tower: 2
---
Unser Postbote klingelt grundsätzlich dreimal. Diese Angewohnheit soll jede Funktion bekommen können.

Schreib `dreimal(funktion)`. Heraus kommt eine neue Funktion, die das Original dreimal aufruft und alle Ergebnisse als Liste liefert, egal welche Argumente es braucht.

## Start
```python
def dreimal(funktion):
    return funktion


@dreimal
def klingel():
    return "Ding"


print(klingel())
```

## Solution
```python
def dreimal(funktion):
    def neu(*args, **kwargs):
        return [funktion(*args, **kwargs) for _ in range(3)]

    return neu


@dreimal
def klingel():
    return "Ding"


print(klingel())
```

## Tests
- `klingel()` → `["Ding", "Ding", "Ding"]`
- `dreimal(lambda a, b: a + b)(1, 2)` → `[3, 3, 3]`
- `dreimal(int)("11", base=2)` → `[3, 3, 3]`

## Hints
1. Leg in `dreimal` eine zweite Funktion an und gib sie zurück, ohne sie aufzurufen.
2. `*args` sammelt alle Argumente ein, `**kwargs` alle mit Namen.
3. Mit denselben Sternen reichst du sie weiter: `funktion(*args, **kwargs)`.

## Cheat sheet
**Dekorator:** `@dreimal` über einer Funktion ist kurz für `klingel = dreimal(klingel)`.

**Alle Argumente durchreichen:**
```python
def neu(*args, **kwargs):
    return funktion(*args, **kwargs)
```

## Manual
- [Dekoratoren](https://docs.python.org/3/glossary.html#term-decorator)
- [Beliebig viele Argumente](https://docs.python.org/3/tutorial/controlflow.html#arbitrary-argument-lists)
