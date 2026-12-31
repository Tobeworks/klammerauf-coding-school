---
titel: Die Ameisenleiter
---
Emil hat eine Idee. Im Ameisenbau muss sie den Dienstweg nehmen: zu seiner Chefin, zu deren Chefin und so weiter bis zur Königin.

Bau die View `dienstweg` mit `stufe` und `name`. Emil steht auf Stufe 0. Die Kette kann beliebig lang sein.

## Start
```sql
CREATE TABLE ameisen (name TEXT, chefin TEXT);
INSERT INTO ameisen VALUES
  ('Königin', NULL), ('Greta', 'Königin'), ('Frida', 'Greta'),
  ('Emil', 'Frida'), ('Paul', 'Königin');

CREATE VIEW dienstweg AS
SELECT 0 AS stufe, name, chefin
FROM ameisen
WHERE name = 'Emil'; -- Und wer kommt danach?

SELECT stufe, name FROM dienstweg;
```

## Lösung
```sql
CREATE TABLE ameisen (name TEXT, chefin TEXT);
INSERT INTO ameisen VALUES
  ('Königin', NULL), ('Greta', 'Königin'), ('Frida', 'Greta'),
  ('Emil', 'Frida'), ('Paul', 'Königin');

CREATE VIEW dienstweg AS
WITH RECURSIVE weg(stufe, name, chefin) AS (
  SELECT 0, name, chefin FROM ameisen WHERE name = 'Emil'
  UNION ALL
  SELECT stufe + 1, ameisen.name, ameisen.chefin
  FROM weg
  JOIN ameisen ON ameisen.name = weg.chefin
)
SELECT stufe, name FROM weg;

SELECT stufe, name FROM dienstweg;
```

## Tests
- `SELECT stufe, name FROM dienstweg ORDER BY stufe` → `VALUES (0, 'Emil'), (1, 'Frida'), (2, 'Greta'), (3, 'Königin')`
- `UPDATE ameisen SET chefin = 'Paul' WHERE name = 'Emil'; SELECT stufe, name FROM dienstweg ORDER BY stufe` → `VALUES (0, 'Emil'), (1, 'Paul'), (2, 'Königin')`

## Tipps
1. Eine Abfrage, die sich selbst weiterführt, heißt `WITH RECURSIVE`.
2. Sie hat zwei Teile mit `UNION ALL` dazwischen: den Anfang (Emil) und den nächsten Schritt.
3. Im zweiten Teil verbindest du die Kette mit der Tabelle: `JOIN ameisen ON ameisen.name = weg.chefin`. Bei der Königin findet sich niemand mehr, dann ist Schluss.

## Spickzettel
**WITH RECURSIVE:** Anfang, `UNION ALL`, nächster Schritt.
```sql
WITH RECURSIVE zahlen(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM zahlen WHERE n < 5
)
SELECT n FROM zahlen;
```
Ohne `WHERE n < 5` liefe das ewig.

## Handbuch
- [WITH RECURSIVE](https://www.sqlite.org/lang_with.html#recursive_common_table_expressions)
