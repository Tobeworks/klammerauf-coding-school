---
title: The gullible voucher
tower: 2
kind: bug
bug: Gullible Equals Beetle
---
Someone paid with the code `1000`, although the voucher is called `1e3`. The elephant thought that was the same thing.

Make sure that only the truly identical code is accepted.

## Start
```php
<?php

function isValid(string $input, string $code): bool
{
    return $input == $code;
}

var_dump(isValid('1000', '1e3'));
```

## Solution
```php
<?php

function isValid(string $input, string $code): bool
{
    return $input === $code;
}

var_dump(isValid('1000', '1e3'));
```

## Tests
- `isValid('COOKIE', 'COOKIE')` → `true`
- `isValid('1000', '1e3')` → `false`
- `isValid('7', '007')` → `false`

## Hints
1. If both texts look like numbers, PHP compares them as numbers too.
2. `1e3` is a way of writing 1 times 10 to the power of 3, so 1000.
3. Three equals signs compare without converting anything first.

## Cheat sheet
**Loose or strict:**
```php
'7' == '007';   // true, compared as numbers
'7' === '007';  // false
```
When in doubt, always use `===`.

## Manual
- [Comparisons](https://www.php.net/manual/en/language.operators.comparison.php)
