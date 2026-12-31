---
title: Open bracket, close bracket
---
Our signature exercise. Every bracket that opens has to close again, and in the right order.

Write `balanced(text)` for `()`, `[]` and `{}`. Everything else in the text doesn't matter.

## Start
```python
def balanced(text):
    # Your code
    pass
```

## Solution
```python
def balanced(text):
    partner = {")": "(", "]": "[", "}": "{"}
    opened = []
    for char in text:
        if char in partner.values():
            opened.append(char)
        elif char in partner:
            if not opened or opened.pop() != partner[char]:
                return False
    return not opened
```

## Tests
- `balanced("f(x[0])")` → `True`
- `balanced("(]")` → `False`
- `balanced("([)]")` → `False`
- `balanced("{ open")` → `False`
- `balanced(")(")` → `False`
- `balanced("")` → `True`

## Hints
1. Remember every open bracket on a stack. The one opened last has to close first.
2. A list makes a good stack: `append` puts something on top, `pop` takes it off.
3. Two traps: a closing bracket on an empty stack, and brackets still open at the end.

## Cheat sheet
**A stack from a list:**
```python
stack = []
stack.append("(")
stack.pop()  # "("
```
**Lookup:** a dictionary from the closing to the opening bracket saves a lot of `if`s.

## Manual
- [Using lists as stacks](https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks)
