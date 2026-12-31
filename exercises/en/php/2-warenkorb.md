---
title: The heavy basket
---
At the checkout there is a basket with items, prices and quantities. If the items are worth 50 euros or more, the elephant pays for shipping, otherwise it costs 5 euros.

Write `total($basket)`. Every line has a `price` and a `quantity`, all in whole euros. An empty basket costs nothing.

## Start
```php
<?php

function total(array $basket): int
{
    // Your code
    return 0;
}
```

## Solution
```php
<?php

function total(array $basket): int
{
    if ($basket === []) {
        return 0;
    }
    $items = array_sum(array_map(fn($line) => $line['price'] * $line['quantity'], $basket));

    return $items >= 50 ? $items : $items + 5;
}
```

## Tests
- `total([['price' => 10, 'quantity' => 2]])` → `25`
- `total([['price' => 20, 'quantity' => 2], ['price' => 5, 'quantity' => 2]])` → `50`
- `total([])` → `0`

## Hints
1. Work out the value of the items first, shipping comes later.
2. `array_map` turns every line into an amount, `array_sum` adds them up.
3. Deal with the empty basket right at the start.

## Cheat sheet
**Arrow function:** a single line with the `return` built in. It can also see variables from outside.
```php
array_map(fn($number) => $number * $factor, $numbers);
```
**Short if:**
```php
$price = $isMember ? 8 : 10;
```

## Manual
- [array_map](https://www.php.net/manual/en/function.array-map.php)
- [Arrow functions](https://www.php.net/manual/en/functions.arrow.php)
