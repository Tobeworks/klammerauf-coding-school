---
titel: Die verschwundene Rangliste
turm: 2
art: bug
kaefer: Stummer Sortierkäfer
---
Alle haben ihre Punkte abgegeben, und die Rangliste ist weg. Statt der Besten steht da nur `None`.

Die Funktion soll die Punkte absteigend sortiert zurückgeben. Wo sind sie geblieben?

## Start
```python
def rangliste(punkte):
    sortiert = punkte.sort(reverse=True)
    return sortiert


print(rangliste([3, 9, 5]))
```

## Lösung
```python
def rangliste(punkte):
    return sorted(punkte, reverse=True)


print(rangliste([3, 9, 5]))
```

## Tests
- `rangliste([3, 9, 5])` → `[9, 5, 3]`
- `rangliste([7])` → `[7]`
- `rangliste([])` → `[]`

## Tipps
1. Schau im Debugger auf `punkte` und `sortiert`, nachdem sortiert wurde.
2. `.sort()` sortiert die Liste an Ort und Stelle und gibt nichts zurück.
3. `sorted(punkte)` lässt das Original in Ruhe und gibt eine neue Liste zurück.

## Spickzettel
**Zwei Arten zu sortieren:**
```python
liste.sort()          # ändert liste, gibt None zurück
neu = sorted(liste)   # neue Liste
```
Beide kennen `reverse=True` und `key=…`.

## Handbuch
- [Sortieren](https://docs.python.org/3/howto/sorting.html)
