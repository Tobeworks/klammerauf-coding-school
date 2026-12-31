---
title: The list that never gets empty
kind: bug
bug: Clingy List Beetle
---
Everyone gets a fresh shopping list. And yet Anna's milk suddenly turns up on Ben's.

This is one of the most famous Python bugs. Check in the debugger what `shopping` contains on the second call.

## Start
```python
def note(item, shopping=[]):
    shopping.append(item)
    return shopping
```

## Solution
```python
def note(item, shopping=None):
    if shopping is None:
        shopping = []
    shopping.append(item)
    return shopping
```

## Tests
- `[list(note("Milk")), list(note("Bread"))]` → `[["Milk"], ["Bread"]]`
- `note("Eggs", ["Flour"])` → `["Flour", "Eggs"]`

## Hints
1. When is the default value `[]` actually created? On every call or just once?
2. Just once, when the function is defined. All calls share the same list.
3. Use `None` as the default and create the list inside the function.

## Cheat sheet
**Mutable default values:** lists and dictionaries don't belong in the parameter list. The usual pattern:
```python
def f(items=None):
    if items is None:
        items = []
```
**Comparing with `is`:** for `None` always use `is None`, not `== None`.

## Manual
- [Default argument values](https://docs.python.org/3/tutorial/controlflow.html#default-argument-values)
