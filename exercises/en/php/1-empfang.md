---
title: At the front desk
tower: 2
---
The elephant sits at the front desk and greets everyone who has filled in a form. Some people leave fields empty or skip them altogether.

Write `welcome($guest)`. If the name is missing, it says `Welcome, stranger!`. If there is a title, it goes in front.

## Start
```php
<?php

function welcome(array $guest): string
{
    return '';
}

echo welcome(['name' => 'Lovelace', 'title' => 'Dr.']);
```

## Solution
```php
<?php

function welcome(array $guest): string
{
    $name = $guest['name'] ?? 'stranger';
    $title = isset($guest['title']) ? $guest['title'] . ' ' : '';
    return "Welcome, $title$name!";
}

echo welcome(['name' => 'Lovelace', 'title' => 'Dr.']);
```

## Tests
- `welcome(['name' => 'Ada'])` → `'Welcome, Ada!'`
- `welcome(['name' => 'Lovelace', 'title' => 'Dr.'])` → `'Welcome, Dr. Lovelace!'`
- `welcome([])` → `'Welcome, stranger!'`

## Hints
1. `$guest['name'] ?? 'stranger'` gives you the fallback when the key is missing.
2. `isset($guest['title'])` asks whether there is a title.
3. In double quotes, PHP inserts variables directly.

## Cheat sheet
**Fallback:** `??` doesn't complain when the key is missing.
```php
$city = $guest['city'] ?? 'somewhere';
```
**Quotation marks:** `"Hello $name"` inserts the value, `'Hello $name'` doesn't.

## Manual
- [Null coalescing](https://www.php.net/manual/en/language.operators.comparison.php#language.operators.comparison.coalesce)
- [isset](https://www.php.net/manual/en/function.isset.php)
