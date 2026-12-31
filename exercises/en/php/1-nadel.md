---
title: The needle right at the front
kind: bug
bug: False Zero Beetle
---
The elephant looks for words in sentences. If the word is right at the beginning, he claims it isn't there.

Yet he even found it. What exactly did `strpos` return?

## Start
```php
<?php

function contains(string $sentence, string $word): bool
{
    $position = strpos($sentence, $word);
    if ($position) {
        return true;
    }
    return false;
}
```

## Solution
```php
<?php

function contains(string $sentence, string $word): bool
{
    return str_contains($sentence, $word);
}
```

## Tests
- `contains('Hay and needle', 'needle')` → `true`
- `contains('needle in the hay', 'needle')` → `true`
- `contains('Only hay', 'needle')` → `false`

## Hints
1. Look at `$position` in the debugger when the word is right at the front.
2. In an `if`, the position `0` counts as false.
3. Compare strictly with `$position !== false`, or just use `str_contains`.

## Cheat sheet
**strpos:** returns the position starting at `0`, or `false` if there is nothing.
```php
if (strpos($text, 'a') !== false) { … }
```
**Since PHP 8:** `str_contains`, `str_starts_with` and `str_ends_with` directly return `true` or `false`.

## Manual
- [strpos](https://www.php.net/manual/en/function.strpos.php)
- [str_contains](https://www.php.net/manual/en/function.str-contains.php)
