---
title: The ice cream parlor
tower: 2
---
There are three sizes: small (`S`) costs 150 cents, medium (`M`) 250 and large (`L`) 400. There is no fourth, and it should stay that way.

The enum is already there. Write the method `price()`.

## Start
```php
<?php

enum IceCream: string
{
    case Small = 'S';
    case Medium = 'M';
    case Large = 'L';

    public function price(): int
    {
        return 0;
    }
}

echo IceCream::Small->price();
```

## Solution
```php
<?php

enum IceCream: string
{
    case Small = 'S';
    case Medium = 'M';
    case Large = 'L';

    public function price(): int
    {
        return match ($this) {
            self::Small => 150,
            self::Medium => 250,
            self::Large => 400,
        };
    }
}

echo IceCream::Small->price();
```

## Tests
- `IceCream::Small->price()` → `150`
- `IceCream::from('M')->price()` → `250`
- `IceCream::from('L')->price()` → `400`

## Hints
1. Inside the method, `$this` is the chosen size.
2. `match ($this) { … }` assigns a value to every case.
3. From the inside, the cases are called `self::Small`, `self::Medium` and `self::Large`.

## Cheat sheet
**Enum:** a type with a fixed set of choices.
```php
IceCream::from('S');      // IceCream::Small
IceCream::tryFrom('X');   // null instead of an error
```
**match** compares strictly and speaks up when a case is missing.

## Manual
- [Enumerations](https://www.php.net/manual/en/language.enumerations.php)
- [match](https://www.php.net/manual/en/control-structures.match.php)
