---
title: What's left
tower: 2
---
There are boxes on the shelf, each with a quantity. Nobody cares about empty boxes.

Write `stock($amounts)`. It returns a new list without the empty boxes, neatly numbered from 0.

## Start
```php
<?php

function stock(array $amounts): array
{
    return array_filter($amounts);
}

print_r(stock([3, 0, 5]));
```

## Solution
```php
<?php

function stock(array $amounts): array
{
    return array_values(array_filter($amounts));
}

print_r(stock([3, 0, 5]));
```

## Tests
- `stock([3, 0, 5])` → `[3, 5]`
- `stock([0, 0, 1])` → `[1]`
- `stock([0])` → `[]`

## Hints
1. The beginning is already there. Press “Go!” and look at the numbers in the output.
2. `array_filter` keeps the old keys, that's why there is a gap.
3. `array_values` numbers them afresh.

## Cheat sheet
**array_filter:** without a function, everything that counts as false is thrown out: `0`, `''`, `null`, `[]`.
```php
array_filter([3, 0, 5]);                 // [0 => 3, 2 => 5]
array_values([0 => 3, 2 => 5]);          // [3, 5]
```

## Manual
- [array_filter](https://www.php.net/manual/en/function.array-filter.php)
- [array_values](https://www.php.net/manual/en/function.array-values.php)
