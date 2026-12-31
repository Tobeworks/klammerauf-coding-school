---
title: The sticky plus
tower: 2
kind: bug
bug: Sticky Plus Beetle
---
Twelve euros plus a three euro tip makes 123 euros, says the till. The guests are outraged.

The amounts come from an input field, so they are text. Fix the calculation.

## Start
```js
function total(price, tip) {
  return price + tip;
}

console.log(total('12', '3'));
```

## Solution
```js
function total(price, tip) {
  return Number(price) + Number(tip);
}

console.log(total('12', '3'));
```

## Tests
- `total('12', '3')` → `15`
- `total('9.5', '0.5')` → `10`
- `total('7', '')` → `7`

## Hints
1. Look at the quotation marks in the debugger: what type are the two values?
2. With text, `+` glues things together. With numbers, it adds them.
3. `Number(text)` turns text into a number. Empty text becomes `0`.

## Cheat sheet
**Text to number:**
```js
Number('12');   // 12
Number('');     // 0
Number('egg');  // NaN
```
Only `+` glues. With `'12' - '3'` JavaScript does the math and gives you `9`.

## Manual
- [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number)
- [Addition](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition)
