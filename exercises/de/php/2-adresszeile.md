---
title: Hübsche Adressen
---
Aus Überschriften sollen saubere Webadressen werden. Umlaute und Leerzeichen haben darin nichts verloren.

Schreib `slug($titel)`. Aus `Käse & Brot!` wird `kaese-brot`.

## Start
```php
<?php

function slug(string $titel): string
{
    // Dein Code
    return $titel;
}
```

## Solution
```php
<?php

function slug(string $titel): string
{
    $ersatz = ['ä' => 'ae', 'ö' => 'oe', 'ü' => 'ue', 'Ä' => 'ae', 'Ö' => 'oe', 'Ü' => 'ue', 'ß' => 'ss'];
    $klein = strtolower(strtr($titel, $ersatz));

    return trim(preg_replace('/[^a-z0-9]+/', '-', $klein), '-');
}
```

## Tests
- `slug('Hallo Welt')` → `'hallo-welt'`
- `slug('Käse & Brot!')` → `'kaese-brot'`
- `slug('  Süße Öfen 24  ')` → `'suesse-oefen-24'`

## Hints
1. Ersetz zuerst die Umlaute. `strtr` nimmt dafür ein ganzes Array.
2. Alles, was kein Buchstabe und keine Ziffer ist, wird ein Bindestrich: `preg_replace` mit `[^a-z0-9]+`.
3. `trim($text, '-')` entfernt Striche am Rand.

## Cheat sheet
**strtr:** mehrere Ersetzungen auf einmal.
```php
strtr('Öl', ['Ö' => 'Oe']); // "Oel"
```
**preg_replace:** ersetzt alles, was auf das Muster passt. `[^…]` heißt „alles außer“, `+` heißt „eins oder mehr“.

## Manual
- [strtr](https://www.php.net/manual/de/function.strtr.php)
- [preg_replace](https://www.php.net/manual/de/function.preg-replace.php)
