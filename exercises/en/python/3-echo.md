---
title: Always rings thrice
tower: 2
---
Our postman always rings three times, on principle. Any function should be able to pick up this habit.

Write `thrice(function)`. It returns a new function that calls the original three times and returns all results as a list, whatever arguments it needs.

## Start
```python
def thrice(function):
    return function


@thrice
def doorbell():
    return "Ding"


print(doorbell())
```

## Solution
```python
def thrice(function):
    def wrapper(*args, **kwargs):
        return [function(*args, **kwargs) for _ in range(3)]

    return wrapper


@thrice
def doorbell():
    return "Ding"


print(doorbell())
```

## Tests
- `doorbell()` → `["Ding", "Ding", "Ding"]`
- `thrice(lambda a, b: a + b)(1, 2)` → `[3, 3, 3]`
- `thrice(int)("11", base=2)` → `[3, 3, 3]`

## Hints
1. Create a second function inside `thrice` and return it without calling it.
2. `*args` collects all arguments, `**kwargs` all the named ones.
3. The same stars pass them on: `function(*args, **kwargs)`.

## Cheat sheet
**Decorator:** `@thrice` above a function is short for `doorbell = thrice(doorbell)`.

**Passing on all arguments:**
```python
def wrapper(*args, **kwargs):
    return function(*args, **kwargs)
```

## Manual
- [Decorators](https://docs.python.org/3/glossary.html#term-decorator)
- [Arbitrary argument lists](https://docs.python.org/3/tutorial/controlflow.html#arbitrary-argument-lists)
