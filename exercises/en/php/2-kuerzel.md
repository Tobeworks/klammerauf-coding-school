---
title: Initials for everyone
tower: 2
---
The coffee mugs at the office only have room for initials.

Write `initials($name)`. `Ada Lovelace` becomes `AL`, always in capital letters.

## Start
```php
<?php

function initials(string $name): string
{
    return $name;
}

echo initials('Ada Lovelace');
```

## Solution
```php
<?php

function initials(string $name): string
{
    $first = array_map(fn($part) => $part[0], explode(' ', $name));
    return strtoupper(implode('', $first));
}

echo initials('Ada Lovelace');
```

## Tests
- `initials('Ada Lovelace')` → `'AL'`
- `initials('grace brewster hopper')` → `'GBH'`
- `initials('Cher')` → `'C'`

## Hints
1. `explode(' ', $name)` splits the name at the spaces.
2. The first character of a text is `$part[0]`.
3. `implode` glues a list together, `strtoupper` makes everything upper case.

## Cheat sheet
**Splitting and gluing:**
```php
explode('-', 'a-b');        // ['a', 'b']
implode('+', ['a', 'b']);   // 'a+b'
```
**Applying something to every element:** `array_map(fn($x) => …, $list)`

## Manual
- [explode](https://www.php.net/manual/en/function.explode.php)
- [array_map](https://www.php.net/manual/en/function.array-map.php)
