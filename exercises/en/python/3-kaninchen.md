---
title: Endless rabbits
---
Fibonacci counted rabbits: 0, 1, 1, 2, 3, 5, 8 and so on, forever. But a list without an end doesn't fit into any memory.

Write the generator `rabbits()`. With `yield` it delivers one number after another and never stops.

## Start
```python
from itertools import islice


def rabbits():
    # Your code
    yield 0


print(list(islice(rabbits(), 5)))
```

## Solution
```python
from itertools import islice


def rabbits():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b


print(list(islice(rabbits(), 5)))
```

## Tests
- `list(islice(rabbits(), 7))` → `[0, 1, 1, 2, 3, 5, 8]`
- `next(islice(rabbits(), 30, None))` → `832040`

## Hints
1. A generator may run in a `while True`. It only continues when someone wants the next number.
2. You need two variables: the current number and the next one.
3. `a, b = b, a + b` changes both at the same time.

## Cheat sheet
**yield:** hands out a value and pauses the function. For the next value, it continues right there.
```python
def counter():
    n = 0
    while True:
        yield n
        n += 1
```
**islice:** takes just a slice of something endless.

## Manual
- [Generators](https://docs.python.org/3/tutorial/classes.html#generators)
- [itertools.islice](https://docs.python.org/3/library/itertools.html#itertools.islice)
