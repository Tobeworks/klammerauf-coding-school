---
title: Round thing, square thing
---
A painter charges by area. He paints circles and rectangles, and each shape comes with different measurements.

Create the type `Shape`. A circle has `kind: 'circle'` and `radius`, a rectangle has `kind: 'rectangle'`, `width` and `height`. Then write `area(shape)`.

## Start
```ts
type Shape = any;

function area(shape: Shape): number {
  return 0;
}
```

## Solution
```ts
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'rectangle'; width: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2;
    case 'rectangle':
      return shape.width * shape.height;
  }
}
```

## Tests
- `area({ kind: 'rectangle', width: 3, height: 4 })` → `12`
- `Math.round(area({ kind: 'circle', radius: 10 }))` → `314`

## Type check
```ts
// @ts-expect-error
const brokenShape: Shape = { kind: 'circle', width: 3 };
```

## Hints
1. Write two object types and join them with `|`.
2. Both have the field `kind`, but with a different fixed text. That is how TypeScript recognizes the shape.
3. Inside `case 'circle':` TypeScript knows that `radius` exists.

## Cheat sheet
**Discriminated union:** a shared field with a fixed value reveals which variant you have.
```ts
type Message =
  | { type: 'text'; content: string }
  | { type: 'image'; url: string };

if (message.type === 'image') message.url;
```
`any` switches checking off. So here it would be the wrong kind of friend.

## Manual
- [Discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)
