---
title: The ant ladder
---
Emil has an idea. In the anthill, it has to go through the proper channels: to his boss, to her boss, and so on up to the queen.

Build the view `channels` with `step` and `name`. Emil is on step 0. The chain can be as long as it likes.

## Start
```sql
CREATE TABLE ants (name TEXT, boss TEXT);
INSERT INTO ants VALUES
  ('Queen', NULL), ('Greta', 'Queen'), ('Frida', 'Greta'),
  ('Emil', 'Frida'), ('Paul', 'Queen');

CREATE VIEW channels AS
SELECT 0 AS step, name, boss
FROM ants
WHERE name = 'Emil'; -- And who comes next?

SELECT step, name FROM channels;
```

## Solution
```sql
CREATE TABLE ants (name TEXT, boss TEXT);
INSERT INTO ants VALUES
  ('Queen', NULL), ('Greta', 'Queen'), ('Frida', 'Greta'),
  ('Emil', 'Frida'), ('Paul', 'Queen');

CREATE VIEW channels AS
WITH RECURSIVE path(step, name, boss) AS (
  SELECT 0, name, boss FROM ants WHERE name = 'Emil'
  UNION ALL
  SELECT step + 1, ants.name, ants.boss
  FROM path
  JOIN ants ON ants.name = path.boss
)
SELECT step, name FROM path;

SELECT step, name FROM channels;
```

## Tests
- `SELECT step, name FROM channels ORDER BY step` → `VALUES (0, 'Emil'), (1, 'Frida'), (2, 'Greta'), (3, 'Queen')`
- `UPDATE ants SET boss = 'Paul' WHERE name = 'Emil'; SELECT step, name FROM channels ORDER BY step` → `VALUES (0, 'Emil'), (1, 'Paul'), (2, 'Queen')`

## Hints
1. A query that keeps itself going is called `WITH RECURSIVE`.
2. It has two parts with `UNION ALL` in between: the beginning (Emil) and the next step.
3. In the second part you connect the chain with the table: `JOIN ants ON ants.name = path.boss`. For the queen there is nobody left to find, and that's the end.

## Cheat sheet
**WITH RECURSIVE:** beginning, `UNION ALL`, next step.
```sql
WITH RECURSIVE numbers(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM numbers WHERE n < 5
)
SELECT n FROM numbers;
```
Without `WHERE n < 5` this would run forever.

## Manual
- [WITH RECURSIVE](https://www.sqlite.org/lang_with.html#recursive_common_table_expressions)
