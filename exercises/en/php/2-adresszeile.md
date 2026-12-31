---
title: Pretty addresses
---
Headlines should become clean web addresses. Accents and spaces have no business in there.

Write `slug($title)`. `Crème & Brûlée!` becomes `creme-brulee`.

## Start
```php
<?php

function slug(string $title): string
{
    // Your code
    return $title;
}
```

## Solution
```php
<?php

function slug(string $title): string
{
    $plain = ['é' => 'e', 'è' => 'e', 'ê' => 'e', 'É' => 'e', 'à' => 'a', 'û' => 'u', 'ü' => 'u', 'ö' => 'o', 'ç' => 'c'];
    $lower = strtolower(strtr($title, $plain));

    return trim(preg_replace('/[^a-z0-9]+/', '-', $lower), '-');
}
```

## Tests
- `slug('Hello World')` → `'hello-world'`
- `slug('Crème & Brûlée!')` → `'creme-brulee'`
- `slug('  Café Élan 24  ')` → `'cafe-elan-24'`

## Hints
1. Replace the accents first: é, è, û and É are enough for the tests. `strtr` takes a whole array for that.
2. Everything that isn't a letter or a digit becomes a hyphen: `preg_replace` with `[^a-z0-9]+`.
3. `trim($text, '-')` removes hyphens around the edges.

## Cheat sheet
**strtr:** several replacements at once.
```php
strtr('Été', ['É' => 'E', 'é' => 'e']); // "Ete"
```
**preg_replace:** replaces everything that matches the pattern. `[^…]` means “anything but”, `+` means “one or more”.

## Manual
- [strtr](https://www.php.net/manual/en/function.strtr.php)
- [preg_replace](https://www.php.net/manual/en/function.preg-replace.php)
