---
title: The seating plan
tower: 2
---
Names here, seat numbers there, both in the right order. Now they just have to find each other, like the two sides of a zipper.

Write `seating(names, seats)`. It returns a dictionary. Anyone who doesn't get a seat isn't in it.

## Start
```python
def seating(names, seats):
    pass  # Your code


print(seating(["Ada", "Linus"], [4, 7]))
```

## Solution
```python
def seating(names, seats):
    return dict(zip(names, seats))


print(seating(["Ada", "Linus"], [4, 7]))
```

## Tests
- `seating(["Ada", "Linus"], [4, 7])` → `{"Ada": 4, "Linus": 7}`
- `seating(["Ada", "Linus", "Grace"], [1])` → `{"Ada": 1}`
- `seating([], [1, 2])` → `{}`

## Hints
1. There is a built-in function for walking through both lists at once. The story already gives away its name.
2. `zip` stops as soon as the shorter list ends.
3. `dict(…)` takes pairs and turns them into a dictionary.

## Cheat sheet
**zip:** walks through several lists at the same time.
```python
for name, seat in zip(["Ada"], [4]):
    print(name, seat)
```

## Manual
- [zip](https://docs.python.org/3/library/functions.html#zip)
- [Dictionaries](https://docs.python.org/3/tutorial/datastructures.html#dictionaries)
