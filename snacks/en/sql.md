## Nothing equals nothing {#nichts-gleich-nichts}
Nothing, twice. Is it the same?
```sql
SELECT NULL = NULL AS equal, NULL IS NULL AS missing;
```
```output
equal | missing
NULL  | 1
```
`NULL` means unknown. Whether two unknowns are equal, SQL doesn't know, so it answers with `NULL` again. Only `IS NULL` gives you a clear answer.

### Your turn
Find everyone whose number is missing.
```sql
CREATE TABLE guests (name TEXT, number TEXT);
INSERT INTO guests VALUES ('Ada', '12'), ('Linus', NULL);

SELECT name FROM guests WHERE number = NULL;
```
```output
name
Linus
```
```solution
CREATE TABLE guests (name TEXT, number TEXT);
INSERT INTO guests VALUES ('Ada', '12'), ('Linus', NULL);

SELECT name FROM guests WHERE number IS NULL;
```

## Seven halves {#sieben-halbe}
Seven divided by two. Once like this, once like that.
```sql
SELECT 7 / 2 AS whole, 7 / 2.0 AS exact;
```
```output
whole | exact
3     | 3.5
```
If you divide two whole numbers, SQLite drops the remainder. As soon as a decimal is involved, it calculates exactly. MySQL would have got 3.5 the first time.

### Your turn
Ten cookies for four people. Calculate exactly, without losing half a cookie.
```sql
SELECT 10 / 4 AS cookies;
```
```output
cookies
2.5
```
```solution
SELECT 10 / 4.0 AS cookies;
```

## Counting is a matter of opinion {#zahlen-ist-ansichtssache}
Three rows, but one score is missing. What counts?
```sql
CREATE TABLE scores (score INTEGER);
INSERT INTO scores VALUES (1), (NULL), (3);

SELECT COUNT(*) AS all_rows, COUNT(score) AS scores, AVG(score) AS average FROM scores;
```
```output
all_rows | scores | average
3        | 2      | 2
```
`COUNT(*)` counts rows, `COUNT(score)` only existing values. `AVG` skips `NULL` as well and divides by two here.

### Your turn
Count how many scores are still missing.
```sql
CREATE TABLE scores (score INTEGER);
INSERT INTO scores VALUES (1), (NULL), (3), (2), (NULL);

SELECT COUNT(*) AS missing FROM scores;
```
```output
missing
2
```
```solution
CREATE TABLE scores (score INTEGER);
INSERT INTO scores VALUES (1), (NULL), (3), (2), (NULL);

SELECT COUNT(*) - COUNT(score) AS missing FROM scores;
```

## The NOT IN trap {#die-falle-not-in}
Show all numbers that aren't on the list. The 3 isn't there, so?
```sql
CREATE TABLE numbers (n INTEGER);
INSERT INTO numbers VALUES (1), (2), (3);

SELECT COUNT(*) AS hits FROM numbers WHERE n NOT IN (1, 2, NULL);
```
```output
hits
0
```
A single `NULL` in the list spoils everything: SQL doesn't know whether 3 equals “unknown”, so the 3 drops out too. `NOT EXISTS` doesn't have this problem.

### Your turn
The 3 isn't forbidden and should show up. Defuse the subquery.
```sql
CREATE TABLE numbers (n INTEGER);
CREATE TABLE forbidden (n INTEGER);
INSERT INTO numbers VALUES (1), (2), (3);
INSERT INTO forbidden VALUES (1), (2), (NULL);

SELECT n FROM numbers WHERE n NOT IN (SELECT n FROM forbidden);
```
```output
n
3
```
```solution
CREATE TABLE numbers (n INTEGER);
CREATE TABLE forbidden (n INTEGER);
INSERT INTO numbers VALUES (1), (2), (3);
INSERT INTO forbidden VALUES (1), (2), (NULL);

SELECT n FROM numbers WHERE n NOT IN (SELECT n FROM forbidden WHERE n IS NOT NULL);
```

## Ten comes before nine {#zehn-kommt-vor-neun}
Three house numbers, stored as text. What order are they in?
```sql
CREATE TABLE house (nr TEXT);
INSERT INTO house VALUES ('9'), ('10'), ('2');

SELECT nr FROM house ORDER BY nr;
```
```output
nr
10
2
9
```
Text is compared character by character, and `1` comes before `2`. With `ORDER BY CAST(nr AS INTEGER)` it's right again.

### Your turn
Sort the house numbers like numbers, the biggest first.
```sql
CREATE TABLE house (nr TEXT);
INSERT INTO house VALUES ('9'), ('10'), ('2');

SELECT nr FROM house ORDER BY nr;
```
```output
nr
10
9
2
```
```solution
CREATE TABLE house (nr TEXT);
INSERT INTO house VALUES ('9'), ('10'), ('2');

SELECT nr FROM house ORDER BY CAST(nr AS INTEGER) DESC;
```
