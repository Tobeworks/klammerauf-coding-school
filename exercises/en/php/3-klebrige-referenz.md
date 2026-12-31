---
title: The sticky reference
kind: bug
bug: Sticky Reference Beetle
---
First all prices are doubled, then they are merely counted. And yet the last price is wrong afterwards, although nobody touches it anymore.

This bug has cost many a night's sleep. Step slowly through the second loop in the debugger and keep an eye on the last element.

## Start
```php
<?php

function double(array $prices): array
{
    foreach ($prices as &$price) {
        $price = $price * 2;
    }

    $count = 0;
    foreach ($prices as $price) {
        $count++;
    }

    return $prices;
}
```

## Solution
```php
<?php

function double(array $prices): array
{
    foreach ($prices as &$price) {
        $price = $price * 2;
    }
    unset($price);

    $count = 0;
    foreach ($prices as $price) {
        $count++;
    }

    return $prices;
}
```

## Tests
- `double([1, 2, 3])` → `[2, 4, 6]`
- `double([10])` → `[20]`

## Hints
1. `&$price` is not a copy but a second name for the element.
2. After the first loop, `$price` still points to the last element. So the second loop writes into it.
3. `unset($price);` after the first loop breaks the connection. Or use `array_map` and you won't need a reference at all.

## Cheat sheet
**foreach with a reference:** changes the original, so always clean up afterwards.
```php
foreach ($list as &$value) {
    $value++;
}
unset($value);
```
**Without a reference:**
```php
$new = array_map(fn($value) => $value + 1, $list);
```

## Manual
- [foreach and references](https://www.php.net/manual/en/control-structures.foreach.php)
