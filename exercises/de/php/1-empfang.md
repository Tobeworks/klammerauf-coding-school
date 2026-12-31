---
title: Am Empfang
tower: 2
---
Der Elefant sitzt am Empfang und begrüßt jeden, der ein Formular ausgefüllt hat. Manche lassen Felder einfach leer oder weg.

Schreib `empfang($gast)`. Fehlt der Name, sagt er `Willkommen, Unbekannt!`. Gibt es einen Titel, kommt er davor.

## Start
```php
<?php

function empfang(array $gast): string
{
    return '';
}

echo empfang(['name' => 'Lovelace', 'titel' => 'Dr.']);
```

## Solution
```php
<?php

function empfang(array $gast): string
{
    $name = $gast['name'] ?? 'Unbekannt';
    $titel = isset($gast['titel']) ? $gast['titel'] . ' ' : '';
    return "Willkommen, $titel$name!";
}

echo empfang(['name' => 'Lovelace', 'titel' => 'Dr.']);
```

## Tests
- `empfang(['name' => 'Ada'])` → `'Willkommen, Ada!'`
- `empfang(['name' => 'Lovelace', 'titel' => 'Dr.'])` → `'Willkommen, Dr. Lovelace!'`
- `empfang([])` → `'Willkommen, Unbekannt!'`

## Hints
1. `$gast['name'] ?? 'Unbekannt'` liefert den Ersatz, wenn der Schlüssel fehlt.
2. `isset($gast['titel'])` fragt, ob es den Titel gibt.
3. In doppelten Anführungszeichen setzt PHP Variablen direkt ein.

## Cheat sheet
**Ersatzwert:** `??` meckert nicht, wenn der Schlüssel fehlt.
```php
$ort = $gast['ort'] ?? 'irgendwo';
```
**Anführungszeichen:** `"Hallo $name"` setzt ein, `'Hallo $name'` nicht.

## Manual
- [Null Coalescing](https://www.php.net/manual/de/language.operators.comparison.php#language.operators.comparison.coalesce)
- [isset](https://www.php.net/manual/de/function.isset.php)
