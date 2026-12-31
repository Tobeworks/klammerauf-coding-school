## Nichts gleich nichts
Zweimal nichts. Ist das dasselbe?
```sql
SELECT NULL = NULL AS gleich, NULL IS NULL AS ist;
```
```ausgabe
gleich | ist
NULL   | 1
```
`NULL` heißt unbekannt. Ob zwei Unbekannte gleich sind, weiß SQL nicht und antwortet wieder mit `NULL`. Nur `IS NULL` gibt eine klare Antwort.

## Sieben halbe
Sieben geteilt durch zwei. Einmal so, einmal so.
```sql
SELECT 7 / 2 AS ganz, 7 / 2.0 AS genau;
```
```ausgabe
ganz | genau
3    | 3.5
```
Teilst du zwei ganze Zahlen, lässt SQLite den Rest weg. Sobald eine Kommazahl dabei ist, rechnet es genau. MySQL käme schon beim ersten Mal auf 3.5.

## Zählen ist Ansichtssache
Drei Zeilen, aber eine Note fehlt. Was zählt?
```sql
CREATE TABLE noten (note INTEGER);
INSERT INTO noten VALUES (1), (NULL), (3);

SELECT COUNT(*) AS zeilen, COUNT(note) AS noten, AVG(note) AS schnitt FROM noten;
```
```ausgabe
zeilen | noten | schnitt
3      | 2     | 2
```
`COUNT(*)` zählt Zeilen, `COUNT(note)` nur vorhandene Werte. Auch `AVG` übergeht `NULL` und teilt hier durch zwei.

## Die Falle NOT IN
Zeig alle Zahlen, die nicht auf der Liste stehen. Die 3 fehlt dort, also?
```sql
CREATE TABLE zahlen (n INTEGER);
INSERT INTO zahlen VALUES (1), (2), (3);

SELECT COUNT(*) AS treffer FROM zahlen WHERE n NOT IN (1, 2, NULL);
```
```ausgabe
treffer
0
```
Ein einziges `NULL` in der Liste verdirbt alles: Ob 3 gleich „unbekannt“ ist, weiß SQL nicht, also fällt auch die 3 heraus. `NOT EXISTS` hat das Problem nicht.

## Zehn kommt vor neun
Drei Hausnummern, als Text gespeichert. In welcher Reihenfolge stehen sie da?
```sql
CREATE TABLE haus (nr TEXT);
INSERT INTO haus VALUES ('9'), ('10'), ('2');

SELECT nr FROM haus ORDER BY nr;
```
```ausgabe
nr
10
2
9
```
Text wird Zeichen für Zeichen verglichen, und die `1` kommt vor der `2`. Mit `ORDER BY CAST(nr AS INTEGER)` stimmt es wieder.
