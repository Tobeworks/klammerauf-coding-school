---
title: Kürzel für alle
tower: 2
---
Auf den Kaffeetassen im Büro ist nur Platz für die Anfangsbuchstaben.

Schreib `kuerzel($name)`. Aus `Ada Lovelace` wird `AL`, immer in Großbuchstaben.

## Start
```php
<?php

function kuerzel(string $name): string
{
    return $name;
}

echo kuerzel('Ada Lovelace');
```

## Solution
```php
<?php

function kuerzel(string $name): string
{
    $erste = array_map(fn($teil) => $teil[0], explode(' ', $name));
    return strtoupper(implode('', $erste));
}

echo kuerzel('Ada Lovelace');
```

## Tests
- `kuerzel('Ada Lovelace')` → `'AL'`
- `kuerzel('grace brewster hopper')` → `'GBH'`
- `kuerzel('Cher')` → `'C'`

## Hints
1. `explode(' ', $name)` zerlegt den Namen an den Leerzeichen.
2. Das erste Zeichen eines Textes ist `$teil[0]`.
3. `implode` klebt eine Liste zusammen, `strtoupper` macht alles groß.

## Cheat sheet
**Zerlegen und kleben:**
```php
explode('-', 'a-b');        // ['a', 'b']
implode('+', ['a', 'b']);   // 'a+b'
```
**Auf jedes Element anwenden:** `array_map(fn($x) => …, $liste)`

## Manual
- [explode](https://www.php.net/manual/de/function.explode.php)
- [array_map](https://www.php.net/manual/de/function.array-map.php)
