---
title: The secret stays here
tower: 2
---
A profile is going public, but please not the password. And TypeScript should know that it's gone.

Write `makePublic(user)`. The result has no `password`, neither in the value nor in the type.

## Start
```ts
interface User {
  name: string;
  age: number;
  password: string;
}

function makePublic(user: User): User {
  return user;
}
```

## Solution
```ts
interface User {
  name: string;
  age: number;
  password: string;
}

function makePublic(user: User): Omit<User, 'password'> {
  const { password, ...rest } = user;
  return rest;
}
```

## Tests
- `makePublic({ name: 'Ada', age: 36, password: 'secret' })` → `{ name: 'Ada', age: 36 }`
- `makePublic({ name: 'Alan', age: 41, password: '' })` → `{ name: 'Alan', age: 41 }`

## Type check
```ts
const ageOfAda: number = makePublic({ name: 'Ada', age: 36, password: 'x' }).age;
// @ts-expect-error
makePublic({ name: 'Ada', age: 36, password: 'x' }).password;
```

## Hints
1. `Omit<User, 'password'>` is a user without that field.
2. The type alone doesn't delete anything. The value really has to go too.
3. `const { password, ...rest } = user;` separates one field from the rest.

## Cheat sheet
**Deriving types:**
```ts
Omit<User, 'password'>  // everything except password
Pick<User, 'name'>      // only name
```
**Rest when unpacking:** `const { a, ...rest } = object;`

## Manual
- [Omit](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)
- [Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
