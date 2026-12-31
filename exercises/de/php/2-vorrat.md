---
title: Was noch da ist
tower: 2
---
Im Regal stehen Kisten mit ihren Mengen. Leere Kisten interessieren niemanden.

Schreib `vorrat($mengen)`. Heraus kommt eine neue Liste ohne die leeren Kisten, sauber durchnummeriert ab 0.

## Start
```php
<?php

function vorrat(array $mengen): array
{
    return array_filter($mengen);
}

print_r(vorrat([3, 0, 5]));
```

## Solution
```php
<?php

function vorrat(array $mengen): array
{
    return array_values(array_filter($mengen));
}

print_r(vorrat([3, 0, 5]));
```

## Tests
- `vorrat([3, 0, 5])` → `[3, 5]`
- `vorrat([0, 0, 1])` → `[1]`
- `vorrat([0])` → `[]`

## Hints
1. Der Anfang ist schon da. Drück „Los!“ und schau dir die Nummern in der Ausgabe an.
2. `array_filter` behält die alten Schlüssel, deshalb klafft eine Lücke.
3. `array_values` nummeriert neu.

## Cheat sheet
**array_filter:** Ohne Funktion fliegt alles raus, was als falsch gilt: `0`, `''`, `null`, `[]`.
```php
array_filter([3, 0, 5]);                 // [0 => 3, 2 => 5]
array_values([0 => 3, 2 => 5]);          // [3, 5]
```

## Manual
- [array_filter](https://www.php.net/manual/de/function.array-filter.php)
- [array_values](https://www.php.net/manual/de/function.array-values.php)
