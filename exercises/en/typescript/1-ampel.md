---
title: Traffic light with types
---
A traffic light knows three colors and no more. Any old `string` is far too generous for that.

Define the type `Color` so that only `'red'`, `'yellow'` and `'green'` are allowed. Then write `next(color)`: red is followed by green, green by yellow, and yellow by red.

## Start
```ts
type Color = string;

function next(color: Color): Color {
  return color;
}
```

## Solution
```ts
type Color = 'red' | 'yellow' | 'green';

function next(color: Color): Color {
  const order: Record<Color, Color> = { red: 'green', green: 'yellow', yellow: 'red' };
  return order[color];
}
```

## Tests
- `next('red')` → `'green'`
- `next('green')` → `'yellow'`
- `next('yellow')` → `'red'`

## Type check
```ts
// @ts-expect-error
const wrongColor: Color = 'purple';
```

## Hints
1. A type can consist of fixed texts, separated by `|`.
2. For the order, an object that maps each color to the next one is enough.
3. `Record<Color, Color>` makes sure you don't forget a color.

## Cheat sheet
**Union of literals:** only exactly these values are allowed.
```ts
type Direction = 'left' | 'right';
```
**Record:** an object that must have every key.
```ts
const angle: Record<Direction, number> = { left: -90, right: 90 };
```

## Manual
- [Literal types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types)
- [Record](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)
