---
title: Das Fließband
tower: 2
---
Die Packerei legt immer ein paar Dinge in ein Päckchen und schiebt es weiter, statt erst alles auf einen Haufen zu stapeln.

Schreib `paeckchen($dinge, $groesse)` als Generator, der ein Päckchen nach dem anderen liefert. Das letzte darf kleiner sein. `array_chunk` wäre geschummelt.

## Start
```php
<?php

function paeckchen(array $dinge, int $groesse): Generator
{
    yield $dinge;
}

foreach (paeckchen([1, 2, 3, 4, 5], 2) as $paeckchen) {
    echo implode(', ', $paeckchen), "\n";
}
```

## Solution
```php
<?php

function paeckchen(array $dinge, int $groesse): Generator
{
    $kiste = [];
    foreach ($dinge as $ding) {
        $kiste[] = $ding;
        if (count($kiste) === $groesse) {
            yield $kiste;
            $kiste = [];
        }
    }
    if ($kiste) {
        yield $kiste;
    }
}

foreach (paeckchen([1, 2, 3, 4, 5], 2) as $paeckchen) {
    echo implode(', ', $paeckchen), "\n";
}
```

## Tests
- `iterator_to_array(paeckchen([1, 2, 3, 4, 5], 2))` → `[[1, 2], [3, 4], [5]]`
- `iterator_to_array(paeckchen(['a', 'b'], 2))` → `[['a', 'b']]`
- `iterator_to_array(paeckchen([], 3))` → `[]`

## Hints
1. Leg die Dinge nacheinander in eine Kiste. Ist sie voll, gib sie mit `yield` weiter und nimm eine neue.
2. `yield` pausiert die Funktion, bis das nächste Päckchen gebraucht wird.
3. Vergiss am Ende die halb volle Kiste nicht. Eine leere willst du aber nicht verschicken.

## Cheat sheet
**Generator:** liefert Werte einzeln, ohne alles im Speicher zu halten.
```php
function zahlen() {
    yield 1;
    yield 2;
}
iterator_to_array(zahlen());  // [1, 2]
```

## Manual
- [Generatoren](https://www.php.net/manual/de/language.generators.overview.php)
