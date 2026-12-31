---
title: Small change
tower: 2
---
The machine should give change with as few coins as possible. It knows 200, 100, 50, 20, 10, 5, 2 and 1 cents.

Write `change(cents)`. It returns a list of coins, the biggest first.

## Start
```python
COINS = [200, 100, 50, 20, 10, 5, 2, 1]


def change(cents):
    pass  # Your code


print(change(80))
```

## Solution
```python
COINS = [200, 100, 50, 20, 10, 5, 2, 1]


def change(cents):
    result = []
    for coin in COINS:
        amount, cents = divmod(cents, coin)
        result += [coin] * amount
    return result


print(change(80))
```

## Tests
- `change(80)` → `[50, 20, 10]`
- `change(40)` → `[20, 20]`
- `change(388)` → `[200, 100, 50, 20, 10, 5, 2, 1]`
- `change(0)` → `[]`

## Hints
1. Go through the coins from big to small. Does another one fit?
2. The same coin can fit several times, so use `while` instead of `if`.
3. Shorter: `divmod(cents, coin)` gives you the amount and the remainder in one go.

## Cheat sheet
**Dividing with a remainder:**
```python
divmod(40, 20)  # (2, 0)
```
**Multiplying a list:** `[20] * 2` gives you `[20, 20]`.

Always taking the biggest coin that fits works for euro coins, but not for every currency you could invent.

## Manual
- [divmod](https://docs.python.org/3/library/functions.html#divmod)
