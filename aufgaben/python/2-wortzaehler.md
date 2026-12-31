---
titel: Papageienprotokoll
---
Ein Papagei plappert den ganzen Tag. Wir führen Protokoll, welches Wort er wie oft sagt.

Schreib `zaehle(satz)`. Heraus kommt ein Dictionary mit jedem Wort und seiner Anzahl, alles kleingeschrieben.

## Start
```python
def zaehle(satz):
    anzahl = {}
    # Dein Code
    return anzahl


print(zaehle("Keks bitte Keks"))
```

## Lösung
```python
def zaehle(satz):
    anzahl = {}
    for wort in satz.lower().split():
        anzahl[wort] = anzahl.get(wort, 0) + 1
    return anzahl


print(zaehle("Keks bitte Keks"))
```

## Tests
- `zaehle("Keks bitte Keks")` → `{"keks": 2, "bitte": 1}`
- `zaehle("Hallo hallo HALLO")` → `{"hallo": 3}`
- `zaehle("")` → `{}`

## Tipps
1. `.split()` ohne Argument trennt an Leerzeichen und verträgt auch leere Texte.
2. Beim ersten Mal gibt es das Wort noch nicht im Dictionary.
3. `anzahl.get(wort, 0)` liefert `0`, wenn das Wort fehlt.

## Spickzettel
**dict.get:** Wert holen, mit Ersatz, falls der Schlüssel fehlt.
```python
preise.get("Keks", 0)
```
**Fertig eingebaut:** `collections.Counter` kann genau das.
```python
from collections import Counter
Counter(["a", "b", "a"])
```

## Handbuch
- [dict.get](https://docs.python.org/3/library/stdtypes.html#dict.get)
- [Counter](https://docs.python.org/3/library/collections.html#collections.Counter)
