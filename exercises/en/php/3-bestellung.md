---
title: Where is my parcel?
---
An order is open, shipped or delivered. As loose text, typos would be inevitable, so we use an enum.

Complete the method `next()` in the enum `Status`. Open becomes shipped, shipped becomes delivered, and delivered stays delivered.

## Start
```php
<?php

enum Status: string
{
    case Open = 'open';
    case Shipped = 'shipped';
    case Delivered = 'delivered';

    public function next(): self
    {
        return $this;
    }
}
```

## Solution
```php
<?php

enum Status: string
{
    case Open = 'open';
    case Shipped = 'shipped';
    case Delivered = 'delivered';

    public function next(): self
    {
        return match ($this) {
            self::Open => self::Shipped,
            self::Shipped, self::Delivered => self::Delivered,
        };
    }
}
```

## Tests
- `Status::Open->next()` → `Status::Shipped`
- `Status::Shipped->next()` → `Status::Delivered`
- `Status::Delivered->next()` → `Status::Delivered`
- `Status::from('open')->next()->next()` → `Status::Delivered`

## Hints
1. In an enum method, `$this` is the current case.
2. `match ($this)` compares strictly and returns a value directly.
3. Separate several cases with the same result by a comma.

## Cheat sheet
**match:** like `switch`, but strict and with a return value. If a case is missing, it throws an error.
```php
$text = match ($number) {
    1, 2 => 'few',
    default => 'many',
};
```
**Enum with a value:** `Status::from('open')` gets the case, `->value` the text.

## Manual
- [Enums](https://www.php.net/manual/en/language.enumerations.php)
- [match](https://www.php.net/manual/en/control-structures.match.php)
