---
titel: Die klebrige Referenz
art: bug
kaefer: Klebriger Referenzkäfer
---
Erst werden alle Preise verdoppelt, dann nur noch durchgezählt. Trotzdem ist danach der letzte Preis falsch, obwohl ihn niemand mehr anfasst.

Dieser Fehler hat schon viele Nächte gekostet. Spul im Debugger langsam durch die zweite Schleife und behalt das letzte Element im Auge.

## Start
```php
<?php

function verdopple(array $preise): array
{
    foreach ($preise as &$preis) {
        $preis = $preis * 2;
    }

    $anzahl = 0;
    foreach ($preise as $preis) {
        $anzahl++;
    }

    return $preise;
}
```

## Lösung
```php
<?php

function verdopple(array $preise): array
{
    foreach ($preise as &$preis) {
        $preis = $preis * 2;
    }
    unset($preis);

    $anzahl = 0;
    foreach ($preise as $preis) {
        $anzahl++;
    }

    return $preise;
}
```

## Tests
- `verdopple([1, 2, 3])` → `[2, 4, 6]`
- `verdopple([10])` → `[20]`

## Tipps
1. `&$preis` ist keine Kopie, sondern ein zweiter Name für das Element.
2. Nach der ersten Schleife zeigt `$preis` immer noch auf das letzte Element. Die zweite Schleife schreibt also dort hinein.
3. `unset($preis);` nach der ersten Schleife löst die Verbindung. Oder du nimmst `array_map` und brauchst gar keine Referenz.

## Spickzettel
**foreach mit Referenz:** ändert das Original, danach immer aufräumen.
```php
foreach ($liste as &$wert) {
    $wert++;
}
unset($wert);
```
**Ohne Referenz:**
```php
$neu = array_map(fn($wert) => $wert + 1, $liste);
```

## Handbuch
- [foreach und Referenzen](https://www.php.net/manual/de/control-structures.foreach.php)
