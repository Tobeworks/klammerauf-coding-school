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

### Jetzt du
Null Punkte sind kein Treffer. Stell die Frage anders.
```lua
local punkte = 0
if punkte then
  print('Treffer')
else
  print('Nichts')
end
```
```ausgabe
Nichts
```
```loesung
local punkte = 0
if punkte > 0 then
  print('Treffer')
else
  print('Nichts')
end
```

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

### Jetzt du
Bring den Vergleich dazu, die beiden als gleich zu erkennen.
```lua
local eingabe = '10'
print(eingabe == 10)
```
```ausgabe
true
```
```loesung
local eingabe = '10'
print(tonumber(eingabe) == 10)
```

## Drei Arten von sieben
Teilen, ganzzahlig teilen, hoch zwei. Achte auf die Kommas.
```lua
print(7 / 2, 7 // 2, 7 ^ 2)
```
```ausgabe
3.5	3	49.0
```
`/` und `^` liefern immer Kommazahlen, auch wenn es aufgeht. `//` bleibt bei ganzen Zahlen ganz.

### Jetzt du
Sieben Kekse für zwei: Wie viele bekommt jeder, und wie viele bleiben übrig? Alles in ganzen Zahlen.
```lua
local kekse = 7
print(kekse / 2, 'Rest', kekse)
```
```ausgabe
3	Rest	1
```
```loesung
local kekse = 7
print(kekse // 2, 'Rest', kekse % 2)
```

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

### Jetzt du
Diesmal zählt nur die zweite Antwort: Wie oft kommt das kleine k vor?
```lua
local text = 'Keks knackt'
local neu = string.gsub(text, 'k', 'k')
print(neu)
```
```ausgabe
3
```
```loesung
local text = 'Keks knackt'
local neu, anzahl = string.gsub(text, 'k', 'k')
print(anzahl)
```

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

### Jetzt du
Drei Tassen rücken im Kreis eins weiter. Schreib den Tausch in eine Zeile dazwischen.
```lua
local a, b, c = 'Tee', 'Kakao', 'Milch'
print(a, b, c)
```
```ausgabe
Milch	Tee	Kakao
```
```loesung
local a, b, c = 'Tee', 'Kakao', 'Milch'
a, b, c = c, a, b
print(a, b, c)
```
