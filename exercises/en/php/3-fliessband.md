---
title: The conveyor belt
tower: 2
---
The packing department always puts a few things into a parcel and pushes it along, instead of piling everything up first.

Write `parcels($things, $size)` as a generator that delivers one parcel after another. The last one may be smaller. `array_chunk` would be cheating.

## Start
```php
<?php

function parcels(array $things, int $size): Generator
{
    yield $things;
}

foreach (parcels([1, 2, 3, 4, 5], 2) as $parcel) {
    echo implode(', ', $parcel), "\n";
}
```

## Solution
```php
<?php

function parcels(array $things, int $size): Generator
{
    $box = [];
    foreach ($things as $thing) {
        $box[] = $thing;
        if (count($box) === $size) {
            yield $box;
            $box = [];
        }
    }
    if ($box) {
        yield $box;
    }
}

foreach (parcels([1, 2, 3, 4, 5], 2) as $parcel) {
    echo implode(', ', $parcel), "\n";
}
```

## Tests
- `iterator_to_array(parcels([1, 2, 3, 4, 5], 2))` → `[[1, 2], [3, 4], [5]]`
- `iterator_to_array(parcels(['a', 'b'], 2))` → `[['a', 'b']]`
- `iterator_to_array(parcels([], 3))` → `[]`

## Hints
1. Put the things into a box one by one. When it is full, pass it on with `yield` and take a new one.
2. `yield` pauses the function until the next parcel is needed.
3. Don't forget the half-full box at the end. But you don't want to ship an empty one.

## Cheat sheet
**Generator:** delivers values one at a time without keeping everything in memory.
```php
function numbers() {
    yield 1;
    yield 2;
}
iterator_to_array(numbers());  // [1, 2]
```

## Manual
- [Generators](https://www.php.net/manual/en/language.generators.overview.php)
