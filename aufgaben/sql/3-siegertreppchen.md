---
titel: Das Siegertreppchen
---
Hase und Fuchs sind gleichzeitig im Ziel. Beide bekommen Platz 1, Platz 2 bleibt leer, und der Dachs wird Dritter.

Bau die View `treppchen` mit `platz` und `name` für die Plätze 1 bis 3. Bei Gleichstand geht es nach dem Alphabet.

## Start
```sql
CREATE TABLE rennen (name TEXT, sekunden INTEGER);
INSERT INTO rennen VALUES ('Schnecke', 95), ('Igel', 40), ('Hase', 12), ('Fuchs', 12), ('Dachs', 31);

CREATE VIEW treppchen AS
SELECT 1 AS platz, name -- Alle auf Platz 1, das gibt Gedränge
FROM rennen;

SELECT * FROM treppchen;
```

## Lösung
```sql
CREATE TABLE rennen (name TEXT, sekunden INTEGER);
INSERT INTO rennen VALUES ('Schnecke', 95), ('Igel', 40), ('Hase', 12), ('Fuchs', 12), ('Dachs', 31);

CREATE VIEW treppchen AS
SELECT platz, name
FROM (
  SELECT RANK() OVER (ORDER BY sekunden) AS platz, name
  FROM rennen
)
WHERE platz <= 3
ORDER BY platz, name;

SELECT * FROM treppchen;
```

## Tests
- `SELECT platz, name FROM treppchen` → `VALUES (1, 'Fuchs'), (1, 'Hase'), (3, 'Dachs')`
- `INSERT INTO rennen VALUES ('Falke', 3); SELECT platz, name FROM treppchen` → `VALUES (1, 'Falke'), (2, 'Fuchs'), (2, 'Hase')`

## Tipps
1. Fensterfunktionen rechnen über mehrere Zeilen, ohne sie zusammenzufassen: `… OVER (ORDER BY …)`.
2. `RANK()` vergibt bei Gleichstand denselben Platz und lässt danach eine Lücke.
3. In `WHERE` darf keine Fensterfunktion stehen. Pack die Abfrage in Klammern hinter ein zweites `FROM`.

## Spickzettel
**Fensterfunktion:** jede Zeile bleibt und bekommt eine Rechnung über die anderen dazu.
```sql
SELECT name, ROW_NUMBER() OVER (ORDER BY punkte DESC) AS nr
FROM spieler;
```
**RANK** lässt nach einem Gleichstand Lücken, **DENSE_RANK** nicht.

## Handbuch
- [Fensterfunktionen](https://www.sqlite.org/windowfunctions.html)
