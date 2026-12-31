---
titel: Klammer auf, Klammer zu
---
Unsere Hausaufgabe. Jede Klammer, die aufgeht, muss auch wieder zugehen, und zwar in der richtigen Reihenfolge.

Schreib `geht_auf(text)` für `()`, `[]` und `{}`. Alles andere im Text ist egal.

## Start
```python
def geht_auf(text):
    # Dein Code
    pass
```

## Lösung
```python
def geht_auf(text):
    partner = {")": "(", "]": "[", "}": "{"}
    offen = []
    for zeichen in text:
        if zeichen in partner.values():
            offen.append(zeichen)
        elif zeichen in partner:
            if not offen or offen.pop() != partner[zeichen]:
                return False
    return not offen
```

## Tests
- `geht_auf("f(x[0])")` → `True`
- `geht_auf("(]")` → `False`
- `geht_auf("([)]")` → `False`
- `geht_auf("{ auf")` → `False`
- `geht_auf(")(")` → `False`
- `geht_auf("")` → `True`

## Tipps
1. Merk dir jede offene Klammer auf einem Stapel. Die zuletzt geöffnete muss zuerst zugehen.
2. Eine Liste ist ein guter Stapel: `append` legt drauf, `pop` nimmt runter.
3. Zwei Fallen: eine schließende Klammer bei leerem Stapel, und Klammern, die am Ende noch offen sind.

## Spickzettel
**Stapel mit einer Liste:**
```python
stapel = []
stapel.append("(")
stapel.pop()  # "("
```
**Zuordnung:** Ein Dictionary von der schließenden zur öffnenden Klammer spart viele `if`.

## Handbuch
- [Listen als Stapel](https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks)
