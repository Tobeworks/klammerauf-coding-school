## Comparisons in a row {#vergleiche-am-stuck}
Two comparisons in one breath. Does that work?
```python
x = 5
print(1 < x < 10, 1 < x > 3)
```
```output
True True
```
Python reads `1 < x < 10` like in math, as `1 < x and x < 10`. In JavaScript the same thing would often be nonsense.

### Your turn
Between 18 and 24 degrees it's pleasant. Check both in a single comparison.
```python
for degrees in [17, 21, 25]:
    print(degrees > 18)
```
```output
False
True
False
```
```solution
for degrees in [17, 21, 25]:
    print(18 < degrees < 24)
```

## Doing math with truth {#mit-wahrheit-rechnen}
What is true plus true?
```python
print(True + True)
print(sum(score > 2 for score in [1, 3, 5]))
```
```output
2
2
```
In Python, `True` is a kind of 1 and `False` a kind of 0. This lets you count in one line how many elements meet a condition.

### Your turn
Count only the words with more than four letters, in one line.
```python
words = ["cake", "cookie", "tea", "cocoa"]
print(len(words))
```
```output
2
```
```solution
words = ["cake", "cookie", "tea", "cocoa"]
print(sum(len(word) > 4 for word in words))
```

## The else without an if {#das-else-ohne-if}
Here an `else` belongs to the loop. When does it run?
```python
for number in [1, 3, 5]:
    if number % 2 == 0:
        print("Found:", number)
        break
else:
    print("No even number")
```
```output
No even number
```
The `else` of a loop only runs if the loop ended without a `break`. That's handy for any kind of search.

### Your turn
Something is found here, and still the `else` speaks up. One word is missing.
```python
for number in [1, 8, 5]:
    if number % 2 == 0:
        print("Found:", number)
else:
    print("No even number")
```
```output
Found: 8
```
```solution
for number in [1, 8, 5]:
    if number % 2 == 0:
        print("Found:", number)
        break
else:
    print("No even number")
```

## A matter of rounding {#rundungssache}
All three end in .5. Do they always round up?
```python
print(round(0.5), round(1.5), round(2.5))
```
```output
0 2 2
```
Exactly in the middle, Python rounds to the even number. That way, rounding errors cancel each other out in long sums. At school we learned it differently.

### Your turn
Round the way we learned at school: from .5 always up.
```python
import math

def round_up(x):
    return round(x)

print(round_up(0.5), round_up(1.5), round_up(2.5))
```
```output
1 2 3
```
```solution
import math

def round_up(x):
    return math.floor(x + 0.5)

print(round_up(0.5), round_up(1.5), round_up(2.5))
```

## The rest is for the snake {#der-rest-ist-fur-die-schlange}
Four letters, two variables. What ends up where?
```python
first, *rest = "Cake"
print(first, rest)
```
```output
C ['a', 'k', 'e']
```
The star collects whatever is left over, always as a list. It can also go in the middle: `a, *middle, z = items`.

### Your turn
Take the first and the last letter on their own, the star gets the middle.
```python
first, *rest = "Cake"
print(first, rest)
```
```output
C ['a', 'k'] e
```
```solution
first, *middle, last = "Cake"
print(first, middle, last)
```
