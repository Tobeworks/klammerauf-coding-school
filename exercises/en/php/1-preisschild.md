---
title: The price tag
---
The elephant has opened a shop. The warehouse keeps prices in cents, but on the tag he wants them nice and tidy.

Write `priceTag($cents)`. `123456` becomes `€1,234.56`.

## Start
```php
<?php

function priceTag(int $cents): string
{
    // Your code
    return '';
}

echo priceTag(1999);
```

## Solution
```php
<?php

function priceTag(int $cents): string
{
    return '€' . number_format($cents / 100, 2, '.', ',');
}

echo priceTag(1999);
```

## Tests
- `priceTag(1999)` → `'€19.99'`
- `priceTag(123456)` → `'€1,234.56'`
- `priceTag(5)` → `'€0.05'`

## Hints
1. Divide by 100 first.
2. `number_format` can handle decimals, the decimal point and the thousands separator.
3. In PHP you glue texts together with a dot: `'€' . $a`.

## Cheat sheet
**number_format:** number, decimals, decimal point, thousands separator.
```php
number_format(1234.5, 2, '.', ','); // "1,234.50"
```
Do money math in cents, in whole numbers. To a computer, decimals are only approximate.

## Manual
- [number_format](https://www.php.net/manual/en/function.number-format.php)
