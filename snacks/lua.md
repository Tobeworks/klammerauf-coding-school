## Null ist wahr
In vielen Sprachen gilt die 0 als falsch. Und auf dem Mond?
```lua
if 0 then print('0 ist wahr') end
if '' then print('Leer auch') end
```
```ausgabe
0 ist wahr
Leer auch
```
Falsch sind in Lua nur `false` und `nil`. Alles andere ist wahr, auch die 0 und der leere Text.

## Text plus Zahl
Eine Zehn in Anführungszeichen. Geht das gut?
```lua
print('10' + 5)
print('10' == 10)
```
```ausgabe
15
false
```
Beim Rechnen wandelt Lua Text in Zahlen um, beim Vergleichen nicht. Verlass dich lieber auf `tonumber`.

## Drei Arten von sieben
Teilen, ganzzahlig teilen, hoch zwei. Achte auf die Kommas.
```lua
print(7 / 2, 7 // 2, 7 ^ 2)
```
```ausgabe
3.5	3	49.0
```
`/` und `^` liefern immer Kommazahlen, auch wenn es aufgeht. `//` bleibt bei ganzen Zahlen ganz.

## Eine Antwort zu viel
Aus Keks wird Kecks. Warum steht da noch etwas?
```lua
print(string.gsub('Keks', 'k', 'ck'))
print((string.gsub('Keks', 'k', 'ck')))
```
```ausgabe
Kecks	1
Kecks
```
Funktionen dürfen mehrere Werte zurückgeben, `gsub` nennt auch die Zahl der Ersetzungen. Ein zusätzliches Paar Klammern behält nur den ersten.

## Tausch ohne Zwischenlager
Zwei Tassen, kein drittes Gefäß. Klappt der Tausch?
```lua
local tee, kakao = 'heiß', 'kalt'
tee, kakao = kakao, tee
print(tee, kakao)
```
```ausgabe
kalt	heiß
```
Lua rechnet erst die ganze rechte Seite aus und verteilt dann. Eine Hilfsvariable brauchst du nicht.
