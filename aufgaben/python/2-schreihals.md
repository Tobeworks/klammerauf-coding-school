---
titel: Schreihälse raus
turm: 2
---
Im Chat SCHREIEN wieder ein paar Leute. Wir wollen nur die ruhigen Nachrichten lesen, und Leerzeichen am Rand stören auch.

Schreib `ruhig(nachrichten)`. Nachrichten in Großbuchstaben fliegen raus, die übrigen kommen ohne Leerraum am Rand zurück.

## Start
```python
def ruhig(nachrichten):
    return nachrichten


print(ruhig(["Hallo", "HILFE", " Na gut "]))
```

## Lösung
```python
def ruhig(nachrichten):
    return [text.strip() for text in nachrichten if not text.isupper()]


print(ruhig(["Hallo", "HILFE", " Na gut "]))
```

## Tests
- `ruhig(["Hallo", "HILFE", " Na gut "])` → `["Hallo", "Na gut"]`
- `ruhig(["WO BIST DU?", "Hier."])` → `["Hier."]`
- `ruhig(["LOS!"])` → `[]`

## Tipps
1. `text.isupper()` sagt dir, ob jemand schreit.
2. `text.strip()` entfernt Leerraum an beiden Enden.
3. Filtern und Ändern passen in eine Zeile: `[… for text in nachrichten if …]`.

## Spickzettel
**List Comprehension:** ändern, durchlaufen, filtern.
```python
[n * 2 for n in [1, 2, 3] if n > 1]  # [4, 6]
```

## Handbuch
- [List Comprehensions](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)
- [isupper](https://docs.python.org/3/library/stdtypes.html#str.isupper)
