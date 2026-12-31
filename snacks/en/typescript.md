## Borrowed types {#geliehene-typen}
TypeScript is certain: `age` is a number. What does the running program say?
```ts
const person = JSON.parse('{ "age": "twelve" }') as { age: number };
console.log(typeof person.age);
```
```output
string
```
Types disappear before the code runs. `as` doesn't check anything, it's just your promise. So data from outside really has to be checked.

### Your turn
Next year the child turns 13, not 121. Turn the age into a real number first.
```ts
const child = JSON.parse('{ "age": "12" }') as { age: number };
console.log(child.age + 1);
```
```output
13
```
```solution
const child = JSON.parse('{ "age": "12" }') as { age: string };
console.log(Number(child.age) + 1);
```

## Checking without forgetting {#prufen-ohne-zu-vergessen}
One value is text, one is a list. Does TypeScript still know which is which?
```ts
const colors = {
  red: '#f00',
  blue: [0, 0, 255],
} satisfies Record<string, string | number[]>;

console.log(colors.red.toUpperCase(), colors.blue.length);
```
```output
#F00 3
```
`satisfies` checks against the type but keeps the exact knowledge. With `const colors: Record<…>` TypeScript would only know “text or list” and reject `toUpperCase()`.

### Your turn
Write red in capital letters and join the numbers of blue with hyphens.
```ts
const colors = {
  red: '#f00',
  blue: [0, 0, 255],
} satisfies Record<string, string | number[]>;

console.log(colors.red, colors.blue);
```
```output
#F00 0-0-255
```
```solution
const colors = {
  red: '#f00',
  blue: [0, 0, 255],
} satisfies Record<string, string | number[]>;

console.log(colors.red.toUpperCase(), colors.blue.join('-'));
```

## A list becomes a type {#eine-liste-wird-zum-typ}
Here a type is made from a value. At which position is `'M'`?
```ts
const sizes = ['S', 'M', 'L'] as const;
type Size = (typeof sizes)[number];

const mine: Size = 'M';
console.log(sizes.indexOf(mine));
```
```output
1
```
`as const` remembers the exact texts. This makes `Size` a `'S' | 'M' | 'L'`, and you only maintain the list in one place.

### Your turn
There is an XL now. Add the size and order it.
```ts
const sizes = ['S', 'M', 'L'] as const;
type Size = (typeof sizes)[number];

const mine: Size = 'L';
console.log(sizes.length, mine);
```
```output
4 XL
```
```solution
const sizes = ['S', 'M', 'L', 'XL'] as const;
type Size = (typeof sizes)[number];

const mine: Size = 'XL';
console.log(sizes.length, mine);
```

## If it quacks like a duck {#wenn-es-quakt-wie-eine-ente}
The robot never said it was a duck. Can it join in anyway?
```ts
interface Duck {
  quack(): string;
}

const robot = { quack: () => 'Quack.exe', battery: 80 };
const listenTo = (duck: Duck) => duck.quack();
console.log(listenTo(robot));
```
```output
Quack.exe
```
TypeScript looks at the shape, not at the name. Anything that brings what's needed fits. No `implements` required.

### Your turn
Build a rubber duck that squeaks, and let `listenTo` listen to it too.
```ts
interface Duck {
  quack(): string;
}

const robot = { quack: () => 'Quack.exe' };
const listenTo = (duck: Duck) => duck.quack();
console.log(listenTo(robot));
```
```output
Quack.exe
Squeak
```
```solution
interface Duck {
  quack(): string;
}

const robot = { quack: () => 'Quack.exe' };
const rubber = { quack: () => 'Squeak' };
const listenTo = (duck: Duck) => duck.quack();
console.log(listenTo(robot));
console.log(listenTo(rubber));
```

## Read-only, but only on paper {#schreibgeschutzt-aber-nur-auf-dem-papier}
The list is `readonly`. How long is it in the end?
```ts
const list: readonly number[] = [1, 2];
(list as number[]).push(3);
console.log(list);
```
```output
[1, 2, 3]
```
`readonly` only stops you in the editor. At runtime it's an ordinary list. For real protection there is `Object.freeze`.

### Your turn
`extended` should have an extra 3, while `list` stays untouched. And no `as` at all.
```ts
const list: readonly number[] = [1, 2];
const extended = list;
console.log(list, extended);
```
```output
[1, 2] [1, 2, 3]
```
```solution
const list: readonly number[] = [1, 2];
const extended = [...list, 3];
console.log(list, extended);
```
