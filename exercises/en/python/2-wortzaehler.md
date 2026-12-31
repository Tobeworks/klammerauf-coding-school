---
title: Parrot protocol
---
A parrot chatters all day long. We keep a record of which word it says how often.

Write `count(sentence)`. It returns a dictionary with every word and its count, all in lower case.

## Start
```python
def count(sentence):
    counts = {}
    # Your code
    return counts


print(count("Cookie please cookie"))
```

## Solution
```python
def count(sentence):
    counts = {}
    for word in sentence.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts


print(count("Cookie please cookie"))
```

## Tests
- `count("Cookie please cookie")` → `{"cookie": 2, "please": 1}`
- `count("Hello hello HELLO")` → `{"hello": 3}`
- `count("")` → `{}`

## Hints
1. `.split()` without an argument splits at spaces and copes with empty text too.
2. The first time around, the word isn't in the dictionary yet.
3. `counts.get(word, 0)` returns `0` if the word is missing.

## Cheat sheet
**dict.get:** fetch a value, with a fallback if the key is missing.
```python
prices.get("Cookie", 0)
```
**Built in:** `collections.Counter` does exactly this.
```python
from collections import Counter
Counter(["a", "b", "a"])
```

## Manual
- [dict.get](https://docs.python.org/3/library/stdtypes.html#dict.get)
- [Counter](https://docs.python.org/3/library/collections.html#collections.Counter)
