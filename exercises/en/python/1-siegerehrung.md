---
title: The vanished leaderboard
tower: 2
kind: bug
bug: Silent Sorting Beetle
---
Everyone has handed in their points, and the leaderboard is gone. Instead of the best players, it just says `None`.

The function should return the points sorted from high to low. Where did they go?

## Start
```python
def leaderboard(points):
    ranked = points.sort(reverse=True)
    return ranked


print(leaderboard([3, 9, 5]))
```

## Solution
```python
def leaderboard(points):
    return sorted(points, reverse=True)


print(leaderboard([3, 9, 5]))
```

## Tests
- `leaderboard([3, 9, 5])` → `[9, 5, 3]`
- `leaderboard([7])` → `[7]`
- `leaderboard([])` → `[]`

## Hints
1. Look at `points` and `ranked` in the debugger after the sorting.
2. `.sort()` sorts the list in place and returns nothing.
3. `sorted(points)` leaves the original alone and returns a new list.

## Cheat sheet
**Two ways to sort:**
```python
items.sort()         # changes items, returns None
new = sorted(items)  # a new list
```
Both know `reverse=True` and `key=…`.

## Manual
- [Sorting](https://docs.python.org/3/howto/sorting.html)
