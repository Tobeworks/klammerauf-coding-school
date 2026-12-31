# Your own exercises

An exercise is a Markdown file. Drop it in, done: it shows up in the tower right away.

- **Folder** = interface language, then programming language: `en/javascript`, `en/typescript`, `en/python`, `en/php`, `en/sql`, and the same under `de/`
- **File name** = `level-name.md`, for example `2-my-puzzle.md`. Level 4 and up works too, the tower simply grows.

The file name is also the id under which progress is saved. That's why it has to be the same in `de/` and `en/`, and why it shouldn't change later. Many of the existing names are German.

The easiest way is to copy an existing file. The headings are the same in both languages:

````markdown
---
title: My puzzle
tower: 2         (only for the second tower, otherwise leave it out)
kind: bug        (only for a bug hunt, otherwise leave it out)
bug: My Beetle   (only for a bug hunt: its name in the collection)
---
The story and what there is to do.

## Start
```python
Code that is in the editor at the beginning
```

## Solution
```python
A solution that passes all tests
```

## Tests
- `function(1)` → `2`

## Hints
1. First hint, one line
2. Second hint

## Cheat sheet
A short explanation in Markdown.

## Manual
- [Title](https://…)
````

Left and right of the `→` there is code in the language of the exercise. The comparison is strict: `3` and `3.0` are different.

TypeScript also has `## Type check` with code that is appended when the types are checked. There, `// @ts-expect-error` means: TypeScript has to reject the next line.

In SQL, the left side is a query and the right side the expected result, for example `VALUES ('Ada', 3), ('Linus', 1)`. The left side may also change data first, the next test won't notice.

`pnpm test` checks all exercises: the solution has to pass, the start code must not.
