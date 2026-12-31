---
title: The treasure map
tower: 2
---
The map says `house.cellar.0`. The treasure is buried deep in an object, and sometimes the path leads nowhere.

Write `follow(world, path)`. If the path leads nowhere, it returns `undefined` without anything crashing.

## Start
```js
function follow(world, path) {
  // Your code
}

console.log(follow({ house: { cellar: ['Gold'] } }, 'house.cellar.0'));
```

## Solution
```js
function follow(world, path) {
  let place = world;
  for (const step of path.split('.')) {
    place = place?.[step];
  }
  return place;
}

console.log(follow({ house: { cellar: ['Gold'] } }, 'house.cellar.0'));
```

## Tests
- `follow({ house: { cellar: ['Gold'] } }, 'house.cellar.0')` → `'Gold'`
- `follow({ island: { palms: 0 } }, 'island.palms')` → `0`
- `follow({}, 'forest.cave.chest')` → `undefined`

## Hints
1. Break the path into single steps with `split`.
2. Remember where you are and go one level deeper with every step: `place[step]`.
3. With `place?.[step]` you simply stay calm when there is nothing left.

## Cheat sheet
**Variable key:** `object[name]` instead of `object.name`. This also works for lists with `'0'`.

**Asking carefully:**
```js
undefined?.['door'];  // undefined, no crash
```

## Manual
- [Optional chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
- [split](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split)
