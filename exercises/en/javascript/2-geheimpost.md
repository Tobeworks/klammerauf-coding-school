---
title: Secret mail
tower: 2
---
Even Caesar shifted every letter by a few places when he wrote. With 3 steps, `A` becomes `D`, and after `Z` it starts again at `A`.

Write `encrypt(text, steps)` for capital letters. Everything else stays as it is.

## Start
```js
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function encrypt(text, steps) {
  // Your code
}

console.log(encrypt('COOKIE', 3));
```

## Solution
```js
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function encrypt(text, steps) {
  let secret = '';
  for (const char of text) {
    const place = ALPHABET.indexOf(char);
    secret += place < 0 ? char : ALPHABET[(place + steps) % 26];
  }
  return secret;
}

console.log(encrypt('COOKIE', 3));
```

## Tests
- `encrypt('COOKIE', 3)` → `'FRRNLH'`
- `encrypt('XYZ', 3)` → `'ABC'`
- `encrypt('HELLO, YOU!', 1)` → `'IFMMP, ZPV!'`

## Hints
1. Go through the text character by character with `for (const char of text)` and build up a new text.
2. `ALPHABET.indexOf(char)` tells you the place, or `-1` if it isn't a capital letter.
3. `% 26` takes you back to the start after Z.

## Cheat sheet
**Counting in circles:** the remainder of a division always stays below the limit.
```js
(24 + 3) % 26;  // 1
```
**Finding the place:** `indexOf` returns `-1` if nothing was found.

## Manual
- [Remainder with %](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder)
- [indexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf)
