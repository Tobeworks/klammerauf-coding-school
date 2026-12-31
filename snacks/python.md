## Vergleiche am Stück
Zwei Vergleiche in einem Atemzug. Geht das?
```python
x = 5
print(1 < x < 10, 1 < x > 3)
```
```ausgabe
True True
```
Python liest `1 < x < 10` wie in der Mathematik, also als `1 < x and x < 10`. In JavaScript ergäbe das Gleiche oft Unsinn.

## Mit Wahrheit rechnen
Was ist wahr plus wahr?
```python
print(True + True)
print(sum(note > 2 for note in [1, 3, 5]))
```
```ausgabe
2
2
```
`True` ist in Python eine Art 1 und `False` eine 0. Damit zählst du in einer Zeile, wie viele Elemente eine Bedingung erfüllen.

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
```ausgabe
Keine gerade Zahl
```
Das `else` einer Schleife läuft nur, wenn sie ohne `break` zu Ende kam. Das ist praktisch bei jeder Suche.

## Rundungssache
Alle drei enden auf ,5. Wird immer aufgerundet?
```python
print(round(0.5), round(1.5), round(2.5))
```
```ausgabe
0 2 2
```
Genau in der Mitte rundet Python zur geraden Zahl. So gleichen sich Rundungsfehler in langen Summen aus. In der Schule haben wir es anders gelernt.

## Der Rest ist für die Schlange
Vier Buchstaben, zwei Variablen. Was landet wo?
```python
erster, *rest = "Keks"
print(erster, rest)
```
```ausgabe
K ['e', 'k', 's']
```
Der Stern sammelt alles ein, was übrig bleibt, und zwar immer als Liste. Er darf auch in der Mitte stehen: `a, *mitte, z = liste`.
