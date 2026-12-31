---
title: Die Eisdiele
tower: 2
---
Es gibt drei Größen: klein (`S`) kostet 150 Cent, mittel (`M`) 250 und groß (`L`) 400. Eine vierte gibt es nicht, und dabei soll es bleiben.

Das Enum steht schon da. Schreib die Methode `preis()`.

## Start
```php
<?php

enum Eis: string
{
    case Klein = 'S';
    case Mittel = 'M';
    case Gross = 'L';

    public function preis(): int
    {
        return 0;
    }
}

echo Eis::Klein->preis();
```

## Solution
```php
<?php

enum Eis: string
{
    case Klein = 'S';
    case Mittel = 'M';
    case Gross = 'L';

    public function preis(): int
    {
        return match ($this) {
            self::Klein => 150,
            self::Mittel => 250,
            self::Gross => 400,
        };
    }
}

echo Eis::Klein->preis();
```

## Tests
- `Eis::Klein->preis()` → `150`
- `Eis::from('M')->preis()` → `250`
- `Eis::from('L')->preis()` → `400`

## Hints
1. In der Methode ist `$this` die gewählte Größe.
2. `match ($this) { … }` ordnet jedem Fall einen Wert zu.
3. Die Fälle heißen von innen `self::Klein`, `self::Mittel` und `self::Gross`.

## Cheat sheet
**Enum:** ein Typ mit einer festen Auswahl.
```php
Eis::from('S');      // Eis::Klein
Eis::tryFrom('X');   // null statt Fehler
```
**match** vergleicht streng und meldet sich, wenn ein Fall fehlt.

## Manual
- [Enumerationen](https://www.php.net/manual/de/language.enumerations.php)
- [match](https://www.php.net/manual/de/control-structures.match.php)
