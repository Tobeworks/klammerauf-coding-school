## Ten comes before nine {#zehn-kommt-vor-neun}
Three numbers, sorted once. What order are they in afterwards?
```js
console.log([10, 9, 1].sort());
```
```output
[1, 10, 9]
```
Unless told otherwise, `sort()` compares everything as text, and “10” comes before “9” in the alphabet. For numbers you need `sort((a, b) => a - b)`.

### Your turn
Sort the numbers properly, the biggest first.
```js
const numbers = [10, 9, 200];
console.log(numbers.sort());
```
```output
[200, 10, 9]
```
```solution
const numbers = [10, 9, 200];
console.log(numbers.sort((a, b) => b - a));
```

## Almost three tenths {#fast-drei-zehntel}
That should be true, right?
```js
console.log(0.1 + 0.2 === 0.3);
console.log((0.1 + 0.2).toFixed(2));
```
```output
false
0.30
```
Computers do decimals in binary, where 0.1 has infinitely many digits. A tiny remainder is left over. That's why money is better counted in cents.

### Your turn
Calculate in cents and only convert back to euros at the end. Then the sum is exact.
```js
const gum = 0.1;
const licorice = 0.2;
console.log(gum + licorice);
```
```output
0.3
```
```solution
const gum = 0.1;
const licorice = 0.2;
console.log((gum * 100 + licorice * 100) / 100);
```

## Nothing is an object {#das-nichts-ist-ein-objekt}
What type is `null`?
```js
console.log(typeof null, typeof undefined);
```
```output
object undefined
```
This is a bug from the very first version of JavaScript in 1995. Fixing it would break too many old websites, so it stays. Better check with `value === null`.

### Your turn
`kind` should recognize `null` and call it by its name. Everything else stays as it is.
```js
const kind = (value) => typeof value;

console.log(kind(null), kind('cookie'), kind(7));
```
```output
null string number
```
```solution
const kind = (value) => (value === null ? 'null' : typeof value);

console.log(kind(null), kind('cookie'), kind(7));
```

## The overeager helper {#der-ubereifrige-helfer}
Three texts should become three numbers. Does it work?
```js
console.log(['1', '2', '3'].map(parseInt));
```
```output
[1, NaN, NaN]
```
`map` also passes on the index, and `parseInt` takes it for the number base. There is no “2” in base one. `map(Number)` does what you mean.

### Your turn
This time the numbers are binary. Turn them into normal numbers. `parseInt` can do it, you just have to tell it the base yourself.
```js
console.log(['10', '11', '101'].map(parseInt));
```
```output
[2, 3, 5]
```
```solution
console.log(['10', '11', '101'].map((text) => parseInt(text, 2)));
```

## Constant isn't frozen {#konstant-ist-nicht-eingefroren}
Are you allowed to do this with a constant?
```js
const jar = ['Cinnamon'];
jar.push('Chocolate');
console.log(jar);
```
```output
["Cinnamon", "Chocolate"]
```
`const` only protects the name: `jar` always points to the same list. Its contents may change. If you don't want that, use `Object.freeze(jar)`.

### Your turn
The copy isn't a copy at all. Make sure that only cinnamon stays in `jar`.
```js
const jar = ['Cinnamon'];
const copy = jar;
copy.push('Chocolate');
console.log(jar, copy);
```
```output
["Cinnamon"] ["Cinnamon", "Chocolate"]
```
```solution
const jar = ['Cinnamon'];
const copy = [...jar];
copy.push('Chocolate');
console.log(jar, copy);
```
