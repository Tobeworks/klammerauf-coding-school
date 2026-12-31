---
title: The vanished guest
kind: bug
bug: Join Gobbler
---
Three guests are sitting in the café, but the list only shows two. Linus hasn't ordered anything yet and is simply gone.

Make sure that `overview` names all guests. Anyone who hasn't ordered shows up with a 0.

## Start
```sql
CREATE TABLE guests (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders (guest_id INTEGER, item TEXT);
INSERT INTO guests VALUES (1, 'Ada'), (2, 'Linus'), (3, 'Grace');
INSERT INTO orders VALUES (1, 'Tea'), (1, 'Cookie'), (3, 'Cocoa');

CREATE VIEW overview AS
SELECT name, COUNT(*) AS amount
FROM guests
JOIN orders ON guest_id = id
GROUP BY id
ORDER BY id;

SELECT * FROM overview;
```

## Solution
```sql
CREATE TABLE guests (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders (guest_id INTEGER, item TEXT);
INSERT INTO guests VALUES (1, 'Ada'), (2, 'Linus'), (3, 'Grace');
INSERT INTO orders VALUES (1, 'Tea'), (1, 'Cookie'), (3, 'Cocoa');

CREATE VIEW overview AS
SELECT name, COUNT(item) AS amount
FROM guests
LEFT JOIN orders ON guest_id = id
GROUP BY id
ORDER BY id;

SELECT * FROM overview;
```

## Tests
- `SELECT * FROM overview` → `VALUES ('Ada', 2), ('Linus', 0), ('Grace', 1)`
- `DELETE FROM orders; SELECT * FROM overview` → `VALUES ('Ada', 0), ('Linus', 0), ('Grace', 0)`

## Hints
1. A normal `JOIN` only keeps rows that have a partner on both sides.
2. `LEFT JOIN` keeps everyone from the left. Where there is nothing on the right, you get `NULL`.
3. Does Linus show up with a 1 now? `COUNT(*)` counts rows, `COUNT(column)` only values that aren't `NULL`.

## Cheat sheet
**LEFT JOIN:** everything from the left, `NULL` on the right if need be.
```sql
SELECT author.name, book.title
FROM author
LEFT JOIN book ON book.author_id = author.id;
```
**COUNT(*)** counts rows, **COUNT(column)** counts existing values.

## Manual
- [JOIN](https://www.sqlite.org/lang_select.html#fromclause)
- [COUNT](https://www.sqlite.org/lang_aggfunc.html#count)
