---
titel: Vorwärts wie rückwärts
---
„Otto“ liest sich von beiden Seiten gleich. „Lagerregal“ auch. Die Schlange findet das faszinierend.

Schreib `ist_palindrom(wort)`. Groß- und Kleinschreibung zählt nicht.

## Start
```python
def ist_palindrom(wort):
    # Dein Code
    pass


print(ist_palindrom("Otto"))
```

## Lösung
```python
def ist_palindrom(wort):
    klein = wort.lower()
    return klein == klein[::-1]


print(ist_palindrom("Otto"))
```

## Tests
- `ist_palindrom("Otto")` → `True`
- `ist_palindrom("Lagerregal")` → `True`
- `ist_palindrom("Schlange")` → `False`

## Tipps
1. Mach zuerst alles klein, mit `.lower()`.
2. Ein Ausschnitt mit Schrittweite `-1` dreht den Text um.
3. Ein Vergleich mit `==` ist schon `True` oder `False`. Du brauchst kein `if`.

## Spickzettel
**Slicing:** `text[start:ende:schritt]`, jeder Teil darf fehlen.
```python
"Python"[0:2]   # "Py"
"Python"[::-1]  # "nohtyP"
```

## Handbuch
- [Texte in Python](https://docs.python.org/3/tutorial/introduction.html#text)
- [str.lower](https://docs.python.org/3/library/stdtypes.html#str.lower)
