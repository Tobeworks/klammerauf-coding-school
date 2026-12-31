---
title: Unendlich viele Kaninchen
---
Fibonacci zählte Kaninchen: 0, 1, 1, 2, 3, 5, 8 und so weiter, für immer. Eine Liste ohne Ende passt aber in keinen Speicher.

Schreib den Generator `kaninchen()`. Er liefert mit `yield` eine Zahl nach der anderen und hört nie auf.

## Start
```python
from itertools import islice


def kaninchen():
    # Dein Code
    yield 0


print(list(islice(kaninchen(), 5)))
```

## Solution
```python
from itertools import islice


def kaninchen():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b


print(list(islice(kaninchen(), 5)))
```

## Tests
- `list(islice(kaninchen(), 7))` → `[0, 1, 1, 2, 3, 5, 8]`
- `next(islice(kaninchen(), 30, None))` → `832040`

## Hints
1. Ein Generator darf in `while True` laufen. Er macht nur weiter, wenn jemand die nächste Zahl will.
2. Du brauchst zwei Variablen: die aktuelle Zahl und die nächste.
3. `a, b = b, a + b` ändert beide gleichzeitig.

## Cheat sheet
**yield:** gibt einen Wert heraus und hält die Funktion an. Beim nächsten Wert geht es genau dort weiter.
```python
def zaehler():
    n = 0
    while True:
        yield n
        n += 1
```
**islice:** nimmt nur ein Stück aus etwas Endlosem.

## Manual
- [Generatoren](https://docs.python.org/3/tutorial/classes.html#generators)
- [itertools.islice](https://docs.python.org/3/library/itertools.html#itertools.islice)
