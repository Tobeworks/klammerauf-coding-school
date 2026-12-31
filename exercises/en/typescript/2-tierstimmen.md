---
title: The silent duck
tower: 2
kind: bug
bug: Pushy Exclamation Beetle
---
A duck has moved into the barn, but it doesn't make a sound. TypeScript would have noticed, but someone shut it up with `!`.

Give the duck a `Quack` and make sure no animal is ever forgotten again.

## Start
```ts
type Animal = 'dog' | 'cat' | 'duck';

const sounds: Partial<Record<Animal, string>> = {
  dog: 'Woof',
  cat: 'Meow',
};

function sound(animal: Animal): string {
  return sounds[animal]!;
}
```

## Solution
```ts
type Animal = 'dog' | 'cat' | 'duck';

const sounds: Record<Animal, string> = {
  dog: 'Woof',
  cat: 'Meow',
  duck: 'Quack',
};

function sound(animal: Animal): string {
  return sounds[animal];
}
```

## Tests
- `sound('dog')` → `'Woof'`
- `sound('cat')` → `'Meow'`
- `sound('duck')` → `'Quack'`

## Type check
```ts
const alwaysText: string = sounds.duck;
```

## Hints
1. The `!` claims: there is definitely something here. Nobody ever checks that.
2. `Partial` allows entries to be missing. That is exactly what you don't want.
3. `Record<Animal, string>` demands an entry for every animal.

## Cheat sheet
**Exclamation mark:** `value!` only removes `undefined` from the type, not from the value.

**Complete instead of maybe:**
```ts
Record<Animal, string>           // all of them must be there
Partial<Record<Animal, string>>  // any of them may be missing
```

## Manual
- [Non-null assertion](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#non-null-assertion-operator-postfix-)
- [Record](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)
