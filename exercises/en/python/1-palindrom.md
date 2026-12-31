---
title: Same forwards and backwards
---
“Anna” reads the same from both sides. So does “racecar”. The snake finds this fascinating.

Write `is_palindrome(word)`. Upper and lower case don't matter.

## Start
```python
def is_palindrome(word):
    # Your code
    pass


print(is_palindrome("Anna"))
```

## Solution
```python
def is_palindrome(word):
    lower = word.lower()
    return lower == lower[::-1]


print(is_palindrome("Anna"))
```

## Tests
- `is_palindrome("Anna")` → `True`
- `is_palindrome("Racecar")` → `True`
- `is_palindrome("Snake")` → `False`

## Hints
1. First make everything lower case with `.lower()`.
2. A slice with a step of `-1` reverses the text.
3. A comparison with `==` already is `True` or `False`. You don't need an `if`.

## Cheat sheet
**Slicing:** `text[start:stop:step]`, and each part can be left out.
```python
"Python"[0:2]   # "Py"
"Python"[::-1]  # "nohtyP"
```

## Manual
- [Text in Python](https://docs.python.org/3/tutorial/introduction.html#text)
- [str.lower](https://docs.python.org/3/library/stdtypes.html#str.lower)
