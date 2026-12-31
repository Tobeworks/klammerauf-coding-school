---
title: No shouting
tower: 2
---
A few people are SHOUTING in the chat again. We only want to read the quiet messages, and spaces around the edges are annoying too.

Write `quiet(messages)`. Messages in capital letters are thrown out, the others come back without spaces around the edges.

## Start
```python
def quiet(messages):
    return messages


print(quiet(["Hello", "HELP", " Oh well "]))
```

## Solution
```python
def quiet(messages):
    return [text.strip() for text in messages if not text.isupper()]


print(quiet(["Hello", "HELP", " Oh well "]))
```

## Tests
- `quiet(["Hello", "HELP", " Oh well "])` → `["Hello", "Oh well"]`
- `quiet(["WHERE ARE YOU?", "Here."])` → `["Here."]`
- `quiet(["GO!"])` → `[]`

## Hints
1. `text.isupper()` tells you whether someone is shouting.
2. `text.strip()` removes spaces at both ends.
3. Filtering and changing fit into one line: `[… for text in messages if …]`.

## Cheat sheet
**List comprehension:** change, loop, filter.
```python
[n * 2 for n in [1, 2, 3] if n > 1]  # [4, 6]
```

## Manual
- [List comprehensions](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)
- [isupper](https://docs.python.org/3/library/stdtypes.html#str.isupper)
