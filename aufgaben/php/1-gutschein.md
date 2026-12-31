---
titel: Der gutgläubige Gutschein
turm: 2
art: bug
kaefer: Gutgläubiger Gleichkäfer
---
Jemand hat mit dem Code `1000` bezahlt, obwohl der Gutschein `1e3` heißt. Der Elefant fand, das sei doch dasselbe.

Sorg dafür, dass nur der wirklich gleiche Code gilt.

## Start
```php
<?php

function gilt(string $eingabe, string $code): bool
{
    return $eingabe == $code;
}

var_dump(gilt('1000', '1e3'));
```

## Lösung
```php
<?php

function gilt(string $eingabe, string $code): bool
{
    return $eingabe === $code;
}

var_dump(gilt('1000', '1e3'));
```

## Tests
- `gilt('KEKS', 'KEKS')` → `true`
- `gilt('1000', '1e3')` → `false`
- `gilt('7', '007')` → `false`

## Tipps
1. Sehen beide Texte aus wie Zahlen, vergleicht PHP sie auch als Zahlen.
2. `1e3` ist die Schreibweise für 1 mal 10 hoch 3, also 1000.
3. Drei Gleichheitszeichen vergleichen, ohne vorher etwas umzuwandeln.

## Spickzettel
**Locker oder streng:**
```php
'7' == '007';   // true, als Zahlen verglichen
'7' === '007';  // false
```
Nimm im Zweifel immer `===`.

## Handbuch
- [Vergleiche](https://www.php.net/manual/de/language.operators.comparison.php)
