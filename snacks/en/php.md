## Zero is no longer an apple {#null-ist-kein-apfel-mehr}
Is the number 0 equal to the text “apple”?
```php
<?php
var_dump(0 == 'apple');
```
```output
bool(false)
```
Up to PHP 7 this was `true`, because PHP turned the text into the number 0. Since PHP 8 the number becomes text. With `===` you are always on the safe side.

### Your turn
The text “0” isn't the same as `false`. Compare them so that PHP notices too.
```php
<?php
$input = '0';
var_dump($input == false);
```
```output
bool(false)
```
```solution
<?php
$input = '0';
var_dump($input === false);
```

## The polite copy {#die-hofliche-kopie}
`$b` gets something extra. Does `$a` notice?
```php
<?php
$a = ['Cinnamon'];
$b = $a;
$b[] = 'Chocolate';
echo count($a), ' and ', count($b);
```
```output
1 and 2
```
In PHP, arrays are copied when you assign them, unlike in JavaScript and Python. The copy is only made once you change something, so it costs next to nothing.

### Your turn
This time `$a` should notice. A single character is enough.
```php
<?php
$a = ['Cinnamon'];
$b = $a;
$b[] = 'Chocolate';
echo count($a), ' and ', count($b);
```
```output
2 and 2
```
```solution
<?php
$a = ['Cinnamon'];
$b = &$a;
$b[] = 'Chocolate';
echo count($a), ' and ', count($b);
```

## The spaceship {#das-raumschiff}
What does this `<=>` do?
```php
<?php
$numbers = [10, 9, 1];
usort($numbers, fn($a, $b) => $a <=> $b);
echo implode(', ', $numbers);
```
```output
1, 9, 10
```
The spaceship operator returns -1, 0 or 1, exactly what `usort` needs. If you swap `$a` and `$b`, it sorts in descending order.

### Your turn
Sort by the length of the words, the shortest first.
```php
<?php
$words = ['cookie', 'tea', 'cake'];
usort($words, fn($a, $b) => $a <=> $b);
echo implode(', ', $words);
```
```output
tea, cake, cookie
```
```solution
<?php
$words = ['cookie', 'tea', 'cake'];
usort($words, fn($a, $b) => strlen($a) <=> strlen($b));
echo implode(', ', $words);
```

## Ordering by name {#bestellung-mit-namen}
The size is skipped. Does the order work?
```php
<?php
function coffee(string $size = 'medium', bool $milk = false): string
{
    return "Coffee, $size" . ($milk ? ' with milk' : '');
}

echo coffee(milk: true);
```
```output
Coffee, medium with milk
```
Since PHP 8 you can name arguments and leave out the others. It also reads better than a bare `true`.

### Your turn
Order the small coffee with milk without mentioning the sugar.
```php
<?php
function coffee(string $size = 'medium', int $sugar = 0, bool $milk = false): string
{
    return "$size, $sugar sugar" . ($milk ? ', milk' : '');
}

echo coffee('small');
```
```output
small, 0 sugar, milk
```
```solution
<?php
function coffee(string $size = 'medium', int $sugar = 0, bool $milk = false): string
{
    return "$size, $sugar sugar" . ($milk ? ', milk' : '');
}

echo coffee('small', milk: true);
```

## Three keys, one lock {#drei-schlussel-ein-schloss}
Three entries go in. How many are inside?
```php
<?php
$closet = ['1' => 'Hat', 1 => 'Scarf', true => 'Coat'];
echo count($closet), ': ', $closet[1];
```
```output
1: Coat
```
In PHP, array keys can only be whole numbers or text. `'1'` and `true` both become 1, and the last entry wins.

### Your turn
Fit all three pieces of clothing in without any of them disappearing.
```php
<?php
$closet = ['1' => 'Hat', 1 => 'Scarf', true => 'Coat'];
echo implode(', ', $closet);
```
```output
Hat, Scarf, Coat
```
```solution
<?php
$closet = ['Hat', 'Scarf', 'Coat'];
echo implode(', ', $closet);
```
