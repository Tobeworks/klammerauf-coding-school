---
title: Who's knocking?
---
Our doorman greets everyone by name. If someone turns up without one, he still has something nice to say.

Write `greet(name)`. With a name it returns `Hello, Ada!`, without one `Hello, stranger!`.

## Start
```js
function greet(name) {
  // Your code
}

console.log(greet('Ada'));
```

## Solution
```js
function greet(name = 'stranger') {
  return `Hello, ${name}!`;
}

console.log(greet('Ada'));
```

## Tests
- `greet('Ada')` → `'Hello, Ada!'`
- `greet('Linus')` → `'Hello, Linus!'`
- `greet()` → `'Hello, stranger!'`

## Hints
1. Don't forget the `return`. Without it, a function returns `undefined`.
2. A parameter can have a default value, right in the parentheses with `=`.
3. Between backticks you insert values with `${…}`.

## Cheat sheet
**Default value:** used when the argument is missing or `undefined`. It is not used for `null`.
```js
function coffee(size = 'medium') { … }
```
**Template literal:** text with values inserted.
```js
`A ${size} coffee`
```

## Manual
- [Default parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)
- [Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)
