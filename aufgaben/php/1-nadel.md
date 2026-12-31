---
titel: Die Nadel ganz vorn
art: bug
kaefer: Falscher Nullkäfer
---
Der Elefant sucht Wörter in Sätzen. Steht das Wort ganz am Anfang, behauptet er, es sei nicht da.

Dabei hat er es sogar gefunden. Was genau hat `strpos` zurückgegeben?

## Start
```php
<?php

function enthaelt(string $satz, string $wort): bool
{
    $stelle = strpos($satz, $wort);
    if ($stelle) {
        return true;
    }
    return false;
}
```

## Lösung
```php
<?php

function enthaelt(string $satz, string $wort): bool
{
    return str_contains($satz, $wort);
}
```

## Tests
- `enthaelt('Heu und Nadel', 'Nadel')` → `true`
- `enthaelt('Nadel im Heu', 'Nadel')` → `true`
- `enthaelt('Nur Heu', 'Nadel')` → `false`

## Tipps
1. Schau im Debugger auf `$stelle`, wenn das Wort ganz vorn steht.
2. Die Stelle `0` gilt in einem `if` als falsch.
3. Vergleich streng mit `$stelle !== false`, oder nimm gleich `str_contains`.

## Spickzettel
**strpos:** liefert die Position ab `0`, oder `false`, wenn nichts da ist.
```php
if (strpos($text, 'a') !== false) { … }
```
**Seit PHP 8:** `str_contains`, `str_starts_with` und `str_ends_with` geben direkt `true` oder `false`.

## Handbuch
- [strpos](https://www.php.net/manual/de/function.strpos.php)
- [str_contains](https://www.php.net/manual/de/function.str-contains.php)
