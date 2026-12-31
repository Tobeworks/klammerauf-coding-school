---
title: The podium
---
Hare and Fox cross the finish line at the same time. Both get 1st place, 2nd place stays empty, and Badger comes third.

Build the view `podium` with `place` and `name` for places 1 to 3. Ties are listed alphabetically.

## Start
```sql
CREATE TABLE race (name TEXT, seconds INTEGER);
INSERT INTO race VALUES ('Snail', 95), ('Hedgehog', 40), ('Hare', 12), ('Fox', 12), ('Badger', 31);

CREATE VIEW podium AS
SELECT 1 AS place, name -- Everyone in 1st place, that'll get crowded
FROM race;

SELECT * FROM podium;
```

## Solution
```sql
CREATE TABLE race (name TEXT, seconds INTEGER);
INSERT INTO race VALUES ('Snail', 95), ('Hedgehog', 40), ('Hare', 12), ('Fox', 12), ('Badger', 31);

CREATE VIEW podium AS
SELECT place, name
FROM (
  SELECT RANK() OVER (ORDER BY seconds) AS place, name
  FROM race
)
WHERE place <= 3
ORDER BY place, name;

SELECT * FROM podium;
```

## Tests
- `SELECT place, name FROM podium` → `VALUES (1, 'Fox'), (1, 'Hare'), (3, 'Badger')`
- `INSERT INTO race VALUES ('Falcon', 3); SELECT place, name FROM podium` → `VALUES (1, 'Falcon'), (2, 'Fox'), (2, 'Hare')`

## Hints
1. Window functions calculate across several rows without merging them: `… OVER (ORDER BY …)`.
2. `RANK()` gives the same place to a tie and leaves a gap after it.
3. A window function isn't allowed in `WHERE`. Put the query in parentheses behind a second `FROM`.

## Cheat sheet
**Window function:** every row stays and gets a calculation across the others.
```sql
SELECT name, ROW_NUMBER() OVER (ORDER BY points DESC) AS nr
FROM players;
```
**RANK** leaves gaps after a tie, **DENSE_RANK** doesn't.

## Manual
- [Window functions](https://www.sqlite.org/windowfunctions.html)
