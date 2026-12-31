## Nichts gleich nichts
Zweimal nichts. Ist das dasselbe?
```sql
SELECT NULL = NULL AS gleich, NULL IS NULL AS ist;
```
```output
gleich | ist
NULL   | 1
```
`NULL` heißt unbekannt. Ob zwei Unbekannte gleich sind, weiß SQL nicht und antwortet wieder mit `NULL`. Nur `IS NULL` gibt eine klare Antwort.

### Your turn
Finde alle, von denen die Nummer fehlt.
```sql
CREATE TABLE gaeste (name TEXT, nummer TEXT);
INSERT INTO gaeste VALUES ('Ada', '12'), ('Linus', NULL);

SELECT name FROM gaeste WHERE nummer = NULL;
```
```output
name
Linus
```
```solution
CREATE TABLE gaeste (name TEXT, nummer TEXT);
INSERT INTO gaeste VALUES ('Ada', '12'), ('Linus', NULL);

SELECT name FROM gaeste WHERE nummer IS NULL;
```

## Sieben halbe
Sieben geteilt durch zwei. Einmal so, einmal so.
```sql
SELECT 7 / 2 AS ganz, 7 / 2.0 AS genau;
```
```output
ganz | genau
3    | 3.5
```
Teilst du zwei ganze Zahlen, lässt SQLite den Rest weg. Sobald eine Kommazahl dabei ist, rechnet es genau. MySQL käme schon beim ersten Mal auf 3.5.

### Your turn
Zehn Kekse für vier Leute. Rechne genau, ohne einen halben zu verlieren.
```sql
SELECT 10 / 4 AS kekse;
```
```output
kekse
2.5
```
```solution
SELECT 10 / 4.0 AS kekse;
```

## Zählen ist Ansichtssache
Drei Zeilen, aber eine Note fehlt. Was zählt?
```sql
CREATE TABLE noten (note INTEGER);
INSERT INTO noten VALUES (1), (NULL), (3);

SELECT COUNT(*) AS zeilen, COUNT(note) AS noten, AVG(note) AS schnitt FROM noten;
```
```output
zeilen | noten | schnitt
3      | 2     | 2
```
`COUNT(*)` zählt Zeilen, `COUNT(note)` nur vorhandene Werte. Auch `AVG` übergeht `NULL` und teilt hier durch zwei.

### Your turn
Zähl, wie viele Noten noch fehlen.
```sql
CREATE TABLE noten (note INTEGER);
INSERT INTO noten VALUES (1), (NULL), (3), (2), (NULL);

SELECT COUNT(*) AS fehlen FROM noten;
```
```output
fehlen
2
```
```solution
CREATE TABLE noten (note INTEGER);
INSERT INTO noten VALUES (1), (NULL), (3), (2), (NULL);

SELECT COUNT(*) - COUNT(note) AS fehlen FROM noten;
```

## Die Falle NOT IN
Zeig alle Zahlen, die nicht auf der Liste stehen. Die 3 fehlt dort, also?
```sql
CREATE TABLE zahlen (n INTEGER);
INSERT INTO zahlen VALUES (1), (2), (3);

SELECT COUNT(*) AS treffer FROM zahlen WHERE n NOT IN (1, 2, NULL);
```
```output
treffer
0
```
Ein einziges `NULL` in der Liste verdirbt alles: Ob 3 gleich „unbekannt“ ist, weiß SQL nicht, also fällt auch die 3 heraus. `NOT EXISTS` hat das Problem nicht.

### Your turn
Die 3 ist nicht verboten und soll erscheinen. Entschärf die Unterabfrage.
```sql
CREATE TABLE zahlen (n INTEGER);
CREATE TABLE verboten (n INTEGER);
INSERT INTO zahlen VALUES (1), (2), (3);
INSERT INTO verboten VALUES (1), (2), (NULL);

SELECT n FROM zahlen WHERE n NOT IN (SELECT n FROM verboten);
```
```output
n
3
```
```solution
CREATE TABLE zahlen (n INTEGER);
CREATE TABLE verboten (n INTEGER);
INSERT INTO zahlen VALUES (1), (2), (3);
INSERT INTO verboten VALUES (1), (2), (NULL);

SELECT n FROM zahlen WHERE n NOT IN (SELECT n FROM verboten WHERE n IS NOT NULL);
```

## Zehn kommt vor neun
Drei Hausnummern, als Text gespeichert. In welcher Reihenfolge stehen sie da?
```sql
CREATE TABLE haus (nr TEXT);
INSERT INTO haus VALUES ('9'), ('10'), ('2');

SELECT nr FROM haus ORDER BY nr;
```
```output
nr
10
2
9
```
Text wird Zeichen für Zeichen verglichen, und die `1` kommt vor der `2`. Mit `ORDER BY CAST(nr AS INTEGER)` stimmt es wieder.

### Your turn
Sortier die Hausnummern wie Zahlen, die größte zuerst.
```sql
CREATE TABLE haus (nr TEXT);
INSERT INTO haus VALUES ('9'), ('10'), ('2');

SELECT nr FROM haus ORDER BY nr;
```
```output
nr
10
9
2
```
```solution
CREATE TABLE haus (nr TEXT);
INSERT INTO haus VALUES ('9'), ('10'), ('2');

SELECT nr FROM haus ORDER BY CAST(nr AS INTEGER) DESC;
```
