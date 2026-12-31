# Klammer auf!

![The characters of the school: JavaScript, TypeScript with a hard hat, Python the snake, PHP the elephant, SQL the database barrel and a beetle](docs/characters.svg)

A coding school for in between. Practice JavaScript, TypeScript, Python, PHP and SQL in ten-minute bites, right in your browser, with a debugger that can also rewind. “Klammer auf!” is German for “open bracket!”

**Try it now: [in English](https://klammerauf.deploy.tobeworks.de/?lang=en) or [auf Deutsch](https://klammerauf.deploy.tobeworks.de/?lang=de)**

## What it looks like

![Home page with three towers for JavaScript, TypeScript and Python, plus the daily streak and collected stars](docs/images/start.webp)

You write your solution on the right. Below it, the debugger shows what is inside the variables at every step:

![The exercise “Double socks”: the task on the left, the code with a highlighted line on the right, and the debugger with the variables below](docs/images/workshop.webp)

And on your phone, for the lunch break:

| Pick a tower | Write your solution | See what's wrong |
|---|---|---|
| ![The Python tower on a phone, with stars and beetles](docs/images/phone-tower.webp) | ![Code on a phone, with a row of brackets and arrows below](docs/images/phone-code.webp) | ![The result on a phone with the hint “Everything is there, only the order is wrong.”](docs/images/phone-result.webp) |

## Why it exists

If you code a lot with AI, you type less and less yourself. At some point you have to stop and think about a simple loop. “Klammer auf!” is the antidote: sit down, solve an exercise, done. There is no AI to help you here, just hints, a cheat sheet and the debugger.

The school is for people who have programmed before and want to get back into it. It is not a complete beginner's course.

## What's inside

- **54 exercises in five programming languages and three levels.** Every language has its towers, with the levels stacked on top of each other. Nothing is locked.
- **English and German.** Switch at the top of the home page. The code in the exercises is translated too, and your progress counts in both. German is the default.
- **Bug hunts.** 14 exercises are broken code with real classics, such as the sticky reference in PHP or the mutable default value in Python. Every bug you find ends up as a beetle in your collection.
- **A debugger with reverse gear.** It shows every step with all variables and stops endless loops.
- **Stars.** Three without help, two with hints, one with the solution. Your best result is kept.
- **Knowledge snacks.** 25 short snippets with a surprising result: guess, run, read the answer. Then it's your turn: change the code until the output is right, and see line by line what still differs.
- **Works on your phone.** Task, code and result have their own tabs, “Go!” is always within reach, and a row of brackets and symbols sits above the keyboard.
- **10-minute round.** Three mixed exercises against the clock. Unsolved and easy ones come first.
- **Playground.** An empty space for each language, with no task at all.
- **Help.** Hints in stages, a cheat sheet for every exercise, links to the right place in the manual and plain explanations of common error messages.
- **Clear feedback.** If a result is wrong, you see what was expected, what came out and often why, such as “Everything is there, only the order is wrong.”
- **Daily streak.** The flame counts how many days in a row you have practiced.

## Getting started

You need [Node.js](https://nodejs.org) 22.12 or later and [pnpm](https://pnpm.io). You don't have to install Python or PHP.

```bash
pnpm install
pnpm dev
```

The school then opens in your browser. Use an up-to-date one.

| Command | What it does |
|---|---|
| `pnpm dev` | starts the school and opens it |
| `pnpm test` | checks exercises, snacks, debugger and progress |
| `pnpm check` | checks the types |
| `pnpm build` | builds a static site into `dist` |
| `pnpm preview` | shows the built site |

Once installed, you don't need the internet anymore, only the links to the manuals lead outside. Run `pnpm dev` or `pnpm runtimes` once before `pnpm test`, so that the languages are in place.

The built site expects to live at the root of a domain, not in a subfolder.

## Using the debugger

1. Press “Debug”, or “Take a look” next to a failed test.
2. Step forwards and backwards with the arrow keys or the buttons, or drag the slider.
3. Whatever just changed flashes yellow. Lists are shown as compartments with an index.
4. Click a line number to jump to the next step in that line.

`Ctrl + Enter` or `⌘ + Enter` runs the code. `Tab` indents in the editor. Press `Esc` and then `Tab` to leave it by keyboard.

## Adding exercises

An exercise is a Markdown file, once per interface language and with the same file name:

```text
exercises/
  de/python/2-my-puzzle.md
  en/python/2-my-puzzle.md    ← level 2
```

The digit at the start is the level. A 4 adds another floor to the tower, and `tower: 2` in the header puts the exercise into the second tower of that language. The exact format is described in [exercises/README.md](exercises/README.md). The easiest way is to copy an existing file.

`pnpm test` checks every exercise automatically: the solution has to pass all tests, the start code must not, and both languages need the same exercises.

## Adding knowledge snacks

The snacks of a programming language share one file per interface language, for example `snacks/en/python.md`. A new one is another section:

````markdown
## Comparisons in a row {#vergleiche-am-stueck}
Two comparisons in one breath. Does that work?
```python
x = 5
print(1 < x < 10)
```
```output
True
```
Python reads this like in math.

### Your turn
Between 18 and 24 degrees it's pleasant. Check both in one comparison.
```python
degrees = 25
print(degrees > 18)
```
```output
False
```
```solution
degrees = 25
print(18 < degrees < 24)
```
````

The heading is followed by the question, code, expected output and answer. “Your turn” holds the task, start code, target output and solution. The id in curly brackets links the two translations, so use the same one in both files. `pnpm test` checks both outputs, and that the start code doesn't hit the target yet.

## How it works

There is no server. Every language runs in its own web worker, so an endless loop never freezes the page.

| Language | Runs on | How the debugger records |
|---|---|---|
| JavaScript | the browser itself | [acorn](https://github.com/acornjs/acorn) reads the code, a call goes in front of every statement |
| TypeScript | like JavaScript, types are checked by the [TypeScript](https://www.typescriptlang.org) compiler | [ts-blank-space](https://github.com/bloomberg/ts-blank-space) replaces types with spaces, then like JavaScript |
| Python 3.14 | [Pyodide](https://pyodide.org) | `sys.settrace` |
| SQL | [SQLite](https://www.sqlite.org) through [sql.js](https://github.com/sql-js/sql.js) | all tables are read before every statement |
| PHP 8.4 | [php-wasm](https://github.com/seanmorris/php-wasm) | [php-parser](https://github.com/glayzzle/php-parser) reads the code, a call goes in front of every statement |

The debugger doesn't really pause the program. It records a complete run and plays it back, which is why it can rewind.

```text
exercises/       exercises as Markdown, in de/ and en/
snacks/          knowledge snacks as Markdown, in de/ and en/
src/engine/      run, record and compare code
src/lib/         read exercises, progress, rounds, addresses, translations
src/components/  user interface
src/art/         characters as SVG
scripts/         copies Python, PHP and the TypeScript types to public/laufzeit
tests/           self-test
```

Text in the interface is written in both languages right where it is used: `t('Türme', 'Towers')`.

The interface is built with [Vue](https://vuejs.org), [Vite](https://vite.dev), [Tailwind CSS](https://tailwindcss.com) and [CodeMirror](https://codemirror.net).

## Limits

- The debugger records 2,000 steps at most. A normal run ends after six seconds.
- There is no input with `input()` and no extra packages. PHP also lacks `mbstring`.
- In SQL, the tests check the result of a query, for example on a view.
- TypeScript only accepts syntax that can simply be removed, so no `enum`, for example.
- Your code runs in the browser, but not in an isolated environment. Don't run anything from strangers that you don't trust.

## Your data

Progress, stars and code are only stored in your browser. There is no account, no tracking and no upload. If you delete your browser data, your progress is gone too.

## Contributing

New exercises and snacks are welcome. Good ones can be solved in a few minutes, tell a little story and show something that really comes up in everyday work. Please run `pnpm test` first. The project log in `docs/projektlog.md` is kept in German.

## License

[MIT](LICENSE), © 2026 Tobias Lorsbach. You may use, change and share the code as long as the license text stays with it.

The packages used have their own licenses, including Pyodide (MPL-2.0) and php-wasm (Apache-2.0 or GPL-2.0). The fonts Lilita One and Recursive are licensed under the SIL Open Font License.
