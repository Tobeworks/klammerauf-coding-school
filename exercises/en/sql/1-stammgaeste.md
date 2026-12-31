---
title: Who keeps coming back?
---
The café wants to give its regulars a cookie. A regular is anyone who has been there at least five times.

Fill the view `regulars` with the names of these guests, the most loyal first. A view is a saved query that can be read like a table.

## Start
```sql
CREATE TABLE guests (name TEXT, visits INTEGER);
INSERT INTO guests VALUES ('Ada', 7), ('Linus', 2), ('Grace', 12), ('Bjarne', 5);

CREATE VIEW regulars AS
SELECT name
FROM guests; -- Something is still missing here

SELECT * FROM regulars;
```

## Solution
```sql
CREATE TABLE guests (name TEXT, visits INTEGER);
INSERT INTO guests VALUES ('Ada', 7), ('Linus', 2), ('Grace', 12), ('Bjarne', 5);

CREATE VIEW regulars AS
SELECT name
FROM guests
WHERE visits >= 5
ORDER BY visits DESC;

SELECT * FROM regulars;
```

## Tests
- `SELECT * FROM regulars` → `VALUES ('Grace'), ('Ada'), ('Bjarne')`
- `INSERT INTO guests VALUES ('Rasmus', 9); SELECT * FROM regulars` → `VALUES ('Grace'), ('Rasmus'), ('Ada'), ('Bjarne')`

## Hints
1. `WHERE` only lets rows through that meet a condition.
2. `ORDER BY visits` sorts in ascending order. For the other direction, add one word.
3. `WHERE` comes before `ORDER BY`, and the semicolon goes at the very end.

## Cheat sheet
**Order:** `SELECT`, `FROM`, `WHERE`, `ORDER BY`. The other way round, SQL won't understand you.
```sql
SELECT kind FROM cookies
WHERE price < 3
ORDER BY price DESC;
```
**DESC:** descending, the biggest first.

## Manual
- [SELECT](https://www.sqlite.org/lang_select.html)
- [CREATE VIEW](https://www.sqlite.org/lang_createview.html)
