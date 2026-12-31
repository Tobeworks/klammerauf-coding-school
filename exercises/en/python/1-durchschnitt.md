---
title: Average with a kink
kind: bug
bug: Round-Down Integer Beetle
---
The function should average test scores. But it only returns whole numbers, and without any scores it crashes.

Fix both. For an empty list, the average is `0`.

## Start
```python
def average(scores):
    total = 0
    for score in scores:
        total += score
    return total // len(scores)
```

## Solution
```python
def average(scores):
    if not scores:
        return 0
    return sum(scores) / len(scores)
```

## Tests
- `average([1, 2])` → `1.5`
- `average([2, 3, 4])` → `3.0`
- `average([])` → `0`

## Hints
1. Python has two ways to divide. Which one cuts off the remainder?
2. `//` rounds down, `/` divides exactly.
3. An empty list counts as false, so `if not scores:` is enough.

## Cheat sheet
**Dividing:** `/` always gives you a decimal number, `//` rounds down, `%` is the remainder.
```python
7 / 2   # 3.5
7 // 2  # 3
7 % 2   # 1
```
**Empty means false:** `[]`, `""`, `{}`, `0` and `None`.

## Manual
- [Numbers in Python](https://docs.python.org/3/tutorial/introduction.html#numbers)
- [What counts as false](https://docs.python.org/3/library/stdtypes.html#truth-value-testing)
