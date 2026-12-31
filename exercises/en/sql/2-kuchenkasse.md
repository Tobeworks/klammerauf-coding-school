---
title: Cashing up
---
Closing time. Every sale is on the list separately, but the boss wants to know how much each kind of cake earned in total.

Build the view `earnings` with the columns `kind` and `income`. Only show kinds that earned more than 10 euros, the most money first.

## Start
```sql
CREATE TABLE sales (kind TEXT, pieces INTEGER, price INTEGER);
INSERT INTO sales VALUES
  ('Cheesecake', 3, 4), ('Brownie', 2, 3), ('Cheesecake', 1, 4),
  ('Carrot cake', 1, 5), ('Brownie', 4, 3);

CREATE VIEW earnings AS
SELECT kind, pieces * price AS income
FROM sales;

SELECT * FROM earnings;
```

## Solution
```sql
CREATE TABLE sales (kind TEXT, pieces INTEGER, price INTEGER);
INSERT INTO sales VALUES
  ('Cheesecake', 3, 4), ('Brownie', 2, 3), ('Cheesecake', 1, 4),
  ('Carrot cake', 1, 5), ('Brownie', 4, 3);

CREATE VIEW earnings AS
SELECT kind, SUM(pieces * price) AS income
FROM sales
GROUP BY kind
HAVING SUM(pieces * price) > 10
ORDER BY income DESC;

SELECT * FROM earnings;
```

## Tests
- `SELECT kind, income FROM earnings` → `VALUES ('Brownie', 18), ('Cheesecake', 16)`
- `INSERT INTO sales VALUES ('Carrot cake', 3, 5); SELECT kind, income FROM earnings` → `VALUES ('Carrot cake', 20), ('Brownie', 18), ('Cheesecake', 16)`

## Hints
1. `GROUP BY kind` turns all rows of one kind into a single one.
2. `SUM(…)` adds things up within the group, even whole calculations.
3. `WHERE` filters before the grouping. After it, you filter with `HAVING`.

## Cheat sheet
**Grouping:** one row per group, along with `SUM`, `COUNT`, `AVG`, `MIN` or `MAX`.
```sql
SELECT city, COUNT(*) AS amount
FROM guests
GROUP BY city
HAVING COUNT(*) > 1;
```

## Manual
- [GROUP BY and HAVING](https://www.sqlite.org/lang_select.html#resultset)
- [SUM, COUNT and friends](https://www.sqlite.org/lang_aggfunc.html)
