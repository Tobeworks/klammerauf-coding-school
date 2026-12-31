---
title: Das Preisschild
---
Der Elefant hat einen Laden aufgemacht. Im Lager stehen die Preise in Cent, auf dem Schild will er sie ordentlich deutsch.

Schreib `preisschild($cent)`. Aus `123456` wird `1.234,56 €`.

## Start
```php
<?php

function preisschild(int $cent): string
{
    // Dein Code
    return '';
}

echo preisschild(1999);
```

## Solution
```php
<?php

function preisschild(int $cent): string
{
    return number_format($cent / 100, 2, ',', '.') . ' €';
}

echo preisschild(1999);
```

## Tests
- `preisschild(1999)` → `'19,99 €'`
- `preisschild(123456)` → `'1.234,56 €'`
- `preisschild(5)` → `'0,05 €'`

## Hints
1. Teil zuerst durch 100.
2. `number_format` kann Nachkommastellen, Komma und Tausenderpunkt.
3. Texte klebst du in PHP mit einem Punkt zusammen: `$a . ' €'`.

## Cheat sheet
**number_format:** Zahl, Nachkommastellen, Dezimalzeichen, Tausendertrenner.
```php
number_format(1234.5, 2, ',', '.'); // "1.234,50"
```
Rechne mit Geld in Cent, also in ganzen Zahlen. Kommazahlen sind im Computer nur ungefähr.

## Manual
- [number_format](https://www.php.net/manual/de/function.number-format.php)
