---
title: Wer kommt immer wieder?
---
Das Café will seinen Stammgästen einen Keks schenken. Stammgast ist, wer mindestens fünfmal da war.

Füll die View `stammgaeste` mit den Namen dieser Gäste, die treuesten zuerst. Eine View ist eine gespeicherte Abfrage, die sich wie eine Tabelle lesen lässt.

## Start
```sql
CREATE TABLE gaeste (name TEXT, besuche INTEGER);
INSERT INTO gaeste VALUES ('Ada', 7), ('Linus', 2), ('Grace', 12), ('Bjarne', 5);

CREATE VIEW stammgaeste AS
SELECT name
FROM gaeste; -- Hier fehlt noch etwas

SELECT * FROM stammgaeste;
```

## Solution
```sql
CREATE TABLE gaeste (name TEXT, besuche INTEGER);
INSERT INTO gaeste VALUES ('Ada', 7), ('Linus', 2), ('Grace', 12), ('Bjarne', 5);

CREATE VIEW stammgaeste AS
SELECT name
FROM gaeste
WHERE besuche >= 5
ORDER BY besuche DESC;

SELECT * FROM stammgaeste;
```

## Tests
- `SELECT * FROM stammgaeste` → `VALUES ('Grace'), ('Ada'), ('Bjarne')`
- `INSERT INTO gaeste VALUES ('Rasmus', 9); SELECT * FROM stammgaeste` → `VALUES ('Grace'), ('Rasmus'), ('Ada'), ('Bjarne')`

## Hints
1. `WHERE` lässt nur die Zeilen durch, die eine Bedingung erfüllen.
2. `ORDER BY besuche` sortiert aufsteigend. Für die andere Richtung hängst du ein Wort an.
3. `WHERE` steht vor `ORDER BY`, und das Semikolon kommt ganz ans Ende.

## Cheat sheet
**Reihenfolge:** `SELECT`, `FROM`, `WHERE`, `ORDER BY`. Anders herum versteht SQL dich nicht.
```sql
SELECT sorte FROM kekse
WHERE preis < 3
ORDER BY preis DESC;
```
**DESC:** absteigend, das Größte zuerst.

## Manual
- [SELECT](https://www.sqlite.org/lang_select.html)
- [CREATE VIEW](https://www.sqlite.org/lang_createview.html)
