## Vergleiche am Stück
Zwei Vergleiche in einem Atemzug. Geht das?
```python
x = 5
print(1 < x < 10, 1 < x > 3)
```
```output
True True
```
Python liest `1 < x < 10` wie in der Mathematik, also als `1 < x and x < 10`. In JavaScript ergäbe das Gleiche oft Unsinn.

### Your turn
Angenehm ist es zwischen 18 und 24 Grad. Prüf beides in einem einzigen Vergleich.
```python
for grad in [17, 21, 25]:
    print(grad > 18)
```
```output
False
True
False
```
```solution
for grad in [17, 21, 25]:
    print(18 < grad < 24)
```

## Mit Wahrheit rechnen
Was ist wahr plus wahr?
```python
print(True + True)
print(sum(note > 2 for note in [1, 3, 5]))
```
```output
2
2
```
`True` ist in Python eine Art 1 und `False` eine 0. Damit zählst du in einer Zeile, wie viele Elemente eine Bedingung erfüllen.

### Your turn
Zähl nur die Wörter mit mehr als vier Buchstaben, in einer Zeile.
```python
woerter = ["Keks", "Kuchen", "Tee", "Kakao"]
print(len(woerter))
```
```output
2
```
```solution
woerter = ["Keks", "Kuchen", "Tee", "Kakao"]
print(sum(len(wort) > 4 for wort in woerter))
```

## Das else ohne if
Hier gehört ein `else` zur Schleife. Wann läuft es?
```python
for zahl in [1, 3, 5]:
    if zahl % 2 == 0:
        print("Gefunden:", zahl)
        break
else:
    print("Keine gerade Zahl")
```
```output
Keine gerade Zahl
```
Das `else` einer Schleife läuft nur, wenn sie ohne `break` zu Ende kam. Das ist praktisch bei jeder Suche.

### Your turn
Hier wird etwas gefunden, und trotzdem meldet sich das `else`. Ein Wort fehlt.
```python
for zahl in [1, 8, 5]:
    if zahl % 2 == 0:
        print("Gefunden:", zahl)
else:
    print("Keine gerade Zahl")
```
```output
Gefunden: 8
```
```solution
for zahl in [1, 8, 5]:
    if zahl % 2 == 0:
        print("Gefunden:", zahl)
        break
else:
    print("Keine gerade Zahl")
```

## Rundungssache
Alle drei enden auf ,5. Wird immer aufgerundet?
```python
print(round(0.5), round(1.5), round(2.5))
```
```output
0 2 2
```
Genau in der Mitte rundet Python zur geraden Zahl. So gleichen sich Rundungsfehler in langen Summen aus. In der Schule haben wir es anders gelernt.

### Your turn
Runde so, wie wir es in der Schule gelernt haben: ab ,5 immer nach oben.
```python
import math

def runden(x):
    return round(x)

print(runden(0.5), runden(1.5), runden(2.5))
```
```output
1 2 3
```
```solution
import math

def runden(x):
    return math.floor(x + 0.5)

print(runden(0.5), runden(1.5), runden(2.5))
```

## Der Rest ist für die Schlange
Vier Buchstaben, zwei Variablen. Was landet wo?
```python
erster, *rest = "Keks"
print(erster, rest)
```
```output
K ['e', 'k', 's']
```
Der Stern sammelt alles ein, was übrig bleibt, und zwar immer als Liste. Er darf auch in der Mitte stehen: `a, *mitte, z = liste`.

### Your turn
Nimm den ersten und den letzten Buchstaben einzeln, der Stern bekommt die Mitte.
```python
erster, *rest = "Keks"
print(erster, rest)
```
```output
K ['e', 'k'] s
```
```solution
erster, *mitte, letzter = "Keks"
print(erster, mitte, letzter)
```
