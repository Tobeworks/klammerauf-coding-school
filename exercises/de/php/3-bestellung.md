---
title: Wo bleibt mein Paket?
---
Eine Bestellung ist offen, verschickt oder angekommen. Als loser Text wären Tippfehler vorprogrammiert, also nehmen wir ein Enum.

Ergänze im Enum `Status` die Methode `weiter()`. Offen wird verschickt, verschickt wird angekommen, und angekommen bleibt angekommen.

## Start
```php
<?php

enum Status: string
{
    case Offen = 'offen';
    case Verschickt = 'verschickt';
    case Angekommen = 'angekommen';

    public function weiter(): self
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
    case Offen = 'offen';
    case Verschickt = 'verschickt';
    case Angekommen = 'angekommen';

    public function weiter(): self
    {
        return match ($this) {
            self::Offen => self::Verschickt,
            self::Verschickt, self::Angekommen => self::Angekommen,
        };
    }
}
```

## Tests
- `Status::Offen->weiter()` → `Status::Verschickt`
- `Status::Verschickt->weiter()` → `Status::Angekommen`
- `Status::Angekommen->weiter()` → `Status::Angekommen`
- `Status::from('offen')->weiter()->weiter()` → `Status::Angekommen`

## Hints
1. In einer Enum-Methode ist `$this` der aktuelle Fall.
2. `match ($this)` vergleicht streng und gibt direkt einen Wert zurück.
3. Mehrere Fälle mit gleichem Ergebnis trennst du mit Komma.

## Cheat sheet
**match:** wie `switch`, aber streng und mit Rückgabewert. Fehlt ein Fall, wirft es einen Fehler.
```php
$text = match ($zahl) {
    1, 2 => 'wenig',
    default => 'viel',
};
```
**Enum mit Wert:** `Status::from('offen')` holt den Fall, `->value` den Text.

## Manual
- [Enums](https://www.php.net/manual/de/language.enumerations.php)
- [match](https://www.php.net/manual/de/control-structures.match.php)
