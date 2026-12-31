---
title: No connection
kind: bug
bug: NULL Nibbler
---
Linus and Grace didn't leave a phone number. The query should find exactly these guests, but it doesn't find anyone.

Get `no_number` to name the two of them.

## Start
```sql
CREATE TABLE guests (name TEXT, phone TEXT);
INSERT INTO guests VALUES ('Ada', '0611 42'), ('Linus', NULL), ('Grace', NULL);

CREATE VIEW no_number AS
SELECT name
FROM guests
WHERE phone = NULL
ORDER BY name;

SELECT * FROM no_number;
```

## Solution
```sql
CREATE TABLE guests (name TEXT, phone TEXT);
INSERT INTO guests VALUES ('Ada', '0611 42'), ('Linus', NULL), ('Grace', NULL);

CREATE VIEW no_number AS
SELECT name
FROM guests
WHERE phone IS NULL
ORDER BY name;

SELECT * FROM no_number;
```

## Tests
- `SELECT * FROM no_number` → `VALUES ('Grace'), ('Linus')`
- `INSERT INTO guests VALUES ('Bjarne', ''); SELECT COUNT(*) FROM no_number` → `VALUES (2)`

## Hints
1. `NULL` means “unknown”. Is something unknown equal to something unknown? SQL says: no idea.
2. A comparison with `=` and `NULL` is never true. There is a separate expression for it.
3. `IS NULL` asks whether something is missing.

## Cheat sheet
**NULL:** no value, so neither 0 nor empty text.
```sql
WHERE price IS NULL
WHERE price IS NOT NULL
```
**Fallback:** `COALESCE(price, 0)` takes the first value that isn't `NULL`.

## Manual
- [IS and IS NOT](https://www.sqlite.org/lang_expr.html#isisnot)
- [NULL in SQLite](https://www.sqlite.org/nulls.html)
