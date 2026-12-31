---
titel: Der schwere Korb
---
An der Kasse liegt ein Korb mit Waren, Preisen und Mengen. Ab 50 Euro Warenwert schenkt der Elefant den Versand, sonst kostet er 5 Euro.

Schreib `summe($korb)`. Jede Zeile hat `preis` und `menge`, alles in ganzen Euro. Ein leerer Korb kostet nichts.

## Start
```php
<?php

function summe(array $korb): int
{
    // Dein Code
    return 0;
}
```

## Lösung
```php
<?php

function summe(array $korb): int
{
    if ($korb === []) {
        return 0;
    }
    $waren = array_sum(array_map(fn($zeile) => $zeile['preis'] * $zeile['menge'], $korb));

    return $waren >= 50 ? $waren : $waren + 5;
}
```

## Tests
- `summe([['preis' => 10, 'menge' => 2]])` → `25`
- `summe([['preis' => 20, 'menge' => 2], ['preis' => 5, 'menge' => 2]])` → `50`
- `summe([])` → `0`

## Tipps
1. Rechne zuerst nur den Warenwert aus, der Versand kommt danach.
2. `array_map` macht aus jeder Zeile einen Betrag, `array_sum` zählt sie zusammen.
3. Den leeren Korb fängst du ganz am Anfang ab.

## Spickzettel
**Pfeilfunktion:** eine Zeile, `return` steckt schon drin. Sie sieht auch Variablen von außen.
```php
array_map(fn($zahl) => $zahl * $faktor, $zahlen);
```
**Kurzes if:**
```php
$preis = $mitglied ? 8 : 10;
```

## Handbuch
- [array_map](https://www.php.net/manual/de/function.array-map.php)
- [Pfeilfunktionen](https://www.php.net/manual/de/functions.arrow.php)
