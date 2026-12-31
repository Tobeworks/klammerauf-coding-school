---
title: The impatient till
kind: bug
bug: Impatient Promise Beetle
---
The till asks the warehouse for every price and should then tell you the total. But it always says `0`, whatever is in the basket.

Why doesn't it wait for the prices?

## Start
```js
const warehouse = { bread: 3, cheese: 5, wine: 9 };
const askWarehouse = async (item) => warehouse[item];

async function checkout(basket) {
  let sum = 0;
  basket.forEach(async (item) => {
    sum += await askWarehouse(item);
  });
  return sum;
}
```

## Solution
```js
const warehouse = { bread: 3, cheese: 5, wine: 9 };
const askWarehouse = async (item) => warehouse[item];

async function checkout(basket) {
  const prices = await Promise.all(basket.map(askWarehouse));
  return prices.reduce((sum, price) => sum + price, 0);
}
```

## Tests
- `checkout(['bread', 'cheese'])` → `8`
- `checkout(['wine', 'wine', 'bread'])` → `21`
- `checkout([])` → `0`

## Hints
1. `forEach` ignores whatever the function returns. Even a promise.
2. A `for…of` loop really does wait at `await`.
3. Faster: ask all questions at once with `Promise.all(basket.map(…))`, then add them up.

## Cheat sheet
**Waiting one by one:**
```js
for (const item of basket) {
  const price = await askWarehouse(item);
}
```
**Asking all at once:** `Promise.all` waits for everything and returns the results in the right order.
```js
const prices = await Promise.all(basket.map(askWarehouse));
```

## Manual
- [Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)
- [Array.forEach and async](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)
