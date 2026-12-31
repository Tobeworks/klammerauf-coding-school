---
title: Der Sitzplan
tower: 2
---
Hier die Namen, dort die Platznummern, beide in der richtigen Reihenfolge. Jetzt müssen sie nur noch zueinander finden, wie bei einem Reißverschluss.

Schreib `sitzplan(namen, plaetze)`. Heraus kommt ein Dictionary. Wer keinen Platz mehr bekommt, steht nicht drin.

## Start
```python
def sitzplan(namen, plaetze):
    pass  # Dein Code


print(sitzplan(["Ada", "Linus"], [4, 7]))
```

## Solution
```python
def sitzplan(namen, plaetze):
    return dict(zip(namen, plaetze))


print(sitzplan(["Ada", "Linus"], [4, 7]))
```

## Tests
- `sitzplan(["Ada", "Linus"], [4, 7])` → `{"Ada": 4, "Linus": 7}`
- `sitzplan(["Ada", "Linus", "Grace"], [1])` → `{"Ada": 1}`
- `sitzplan([], [1, 2])` → `{}`

## Hints
1. Für beide Listen zugleich gibt es eine eingebaute Funktion. Sie heißt wie der Reißverschluss auf Englisch.
2. `zip` hört auf, sobald die kürzere Liste zu Ende ist.
3. `dict(…)` nimmt Paare und macht ein Dictionary daraus.

## Cheat sheet
**zip:** läuft durch mehrere Listen gleichzeitig.
```python
for name, platz in zip(["Ada"], [4]):
    print(name, platz)
```

## Manual
- [zip](https://docs.python.org/3/library/functions.html#zip)
- [Dictionarys](https://docs.python.org/3/tutorial/datastructures.html#dictionaries)
