## Null ist kein Apfel mehr
Ist die Zahl 0 gleich dem Text „Apfel“?
```php
<?php
var_dump(0 == 'Apfel');
```
```ausgabe
bool(false)
```
Bis PHP 7 kam hier `true` heraus, weil PHP den Text in die Zahl 0 verwandelt hat. Seit PHP 8 wird die Zahl zum Text. Mit `===` bist du immer auf der sicheren Seite.

## Die höfliche Kopie
`$b` bekommt etwas dazu. Merkt `$a` das?
```php
<?php
$a = ['Zimt'];
$b = $a;
$b[] = 'Schoko';
echo count($a), ' und ', count($b);
```
```ausgabe
1 und 2
```
Arrays werden in PHP beim Zuweisen kopiert, in JavaScript und Python nicht. Die Kopie entsteht erst, wenn du etwas änderst, deshalb kostet sie fast nichts.

## Das Raumschiff
Was macht dieses `<=>`?
```php
<?php
$zahlen = [10, 9, 1];
usort($zahlen, fn($a, $b) => $a <=> $b);
echo implode(', ', $zahlen);
```
```ausgabe
1, 9, 10
```
Der Raumschiff-Operator liefert -1, 0 oder 1, genau was `usort` braucht. Vertauschst du `$a` und `$b`, wird absteigend sortiert.

## Bestellung mit Namen
Die Größe wird übersprungen. Klappt die Bestellung?
```php
<?php
function kaffee(string $groesse = 'mittel', bool $milch = false): string
{
    return "Kaffee, $groesse" . ($milch ? ' mit Milch' : '');
}

echo kaffee(milch: true);
```
```ausgabe
Kaffee, mittel mit Milch
```
Seit PHP 8 darfst du Argumente beim Namen nennen und die übrigen weglassen. Das liest sich auch besser als ein nacktes `true`.

## Drei Schlüssel, ein Schloss
Drei Einträge kommen hinein. Wie viele sind drin?
```php
<?php
$schrank = ['1' => 'Hut', 1 => 'Schal', true => 'Mantel'];
echo count($schrank), ': ', $schrank[1];
```
```ausgabe
1: Mantel
```
Array-Schlüssel sind in PHP nur ganze Zahlen oder Text. `'1'` und `true` werden beide zur 1, und der letzte Eintrag gewinnt.
