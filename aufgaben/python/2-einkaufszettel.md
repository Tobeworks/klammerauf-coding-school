---
titel: Der Zettel, der nie leer wird
art: bug
kaefer: Anhänglicher Listenkäfer
---
Jeder bekommt einen frischen Einkaufszettel. Trotzdem steht bei Ben plötzlich Annas Milch mit drauf.

Das ist einer der berühmtesten Python-Fehler. Schau im Debugger, was beim zweiten Aufruf in `zettel` steht.

## Start
```python
def notiere(ware, zettel=[]):
    zettel.append(ware)
    return zettel
```

## Lösung
```python
def notiere(ware, zettel=None):
    if zettel is None:
        zettel = []
    zettel.append(ware)
    return zettel
```

## Tests
- `[list(notiere("Milch")), list(notiere("Brot"))]` → `[["Milch"], ["Brot"]]`
- `notiere("Eier", ["Mehl"])` → `["Mehl", "Eier"]`

## Tipps
1. Wann wird der Vorgabewert `[]` eigentlich angelegt? Bei jedem Aufruf oder nur einmal?
2. Nur einmal, beim Definieren der Funktion. Alle Aufrufe teilen sich dieselbe Liste.
3. Nimm `None` als Vorgabe und leg die Liste in der Funktion an.

## Spickzettel
**Veränderliche Vorgabewerte:** Listen und Dictionaries gehören nicht in die Parameterklammer. Das übliche Muster:
```python
def f(liste=None):
    if liste is None:
        liste = []
```
**Mit `is` vergleichen:** für `None` immer `is None`, nicht `== None`.

## Handbuch
- [Vorgabewerte für Argumente](https://docs.python.org/3/tutorial/controlflow.html#default-argument-values)
