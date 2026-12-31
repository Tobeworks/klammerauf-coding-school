---
title: Three, two, one
tower: 2
---
The rocket is ready. Someone just has to count backwards.

Write `countdown(n)`. It returns a list from `n` down to 1, with `"Liftoff!"` at the very end.

## Start
```python
def countdown(n):
    pass  # Your code


print(countdown(3))
```

## Solution
```python
def countdown(n):
    return [*range(n, 0, -1), "Liftoff!"]


print(countdown(3))
```

## Tests
- `countdown(3)` → `[3, 2, 1, "Liftoff!"]`
- `countdown(1)` → `[1, "Liftoff!"]`
- `countdown(0)` → `["Liftoff!"]`

## Hints
1. `range` can also go backwards: start, stop, step.
2. With `range`, the stop is never included. So if 1 is the last number, the stop is 0.
3. `list(range(n, 0, -1))` turns it into a list, and `append` adds the liftoff.

## Cheat sheet
**range(start, stop, step):** the stop is not included.
```python
list(range(5, 0, -2))  # [5, 3, 1]
```

## Manual
- [range](https://docs.python.org/3/library/stdtypes.html#range)
