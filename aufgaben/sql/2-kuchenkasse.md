---
titel: Kasse machen
---
Feierabend. Auf dem Zettel steht jeder Verkauf einzeln, die Chefin will aber wissen, was jede Sorte insgesamt eingebracht hat.

Bau die View `kasse` mit den Spalten `sorte` und `einnahmen`. Zeig nur Sorten mit mehr als 10 Euro, das meiste Geld zuerst.

## Start
```sql
CREATE TABLE verkauf (sorte TEXT, stueck INTEGER, preis INTEGER);
INSERT INTO verkauf VALUES
  ('Käsekuchen', 3, 4), ('Brownie', 2, 3), ('Käsekuchen', 1, 4),
  ('Zupfkuchen', 1, 5), ('Brownie', 4, 3);

CREATE VIEW kasse AS
SELECT sorte, stueck * preis AS einnahmen
FROM verkauf;

SELECT * FROM kasse;
```

## Lösung
```sql
CREATE TABLE verkauf (sorte TEXT, stueck INTEGER, preis INTEGER);
INSERT INTO verkauf VALUES
  ('Käsekuchen', 3, 4), ('Brownie', 2, 3), ('Käsekuchen', 1, 4),
  ('Zupfkuchen', 1, 5), ('Brownie', 4, 3);

CREATE VIEW kasse AS
SELECT sorte, SUM(stueck * preis) AS einnahmen
FROM verkauf
GROUP BY sorte
HAVING SUM(stueck * preis) > 10
ORDER BY einnahmen DESC;

SELECT * FROM kasse;
```

## Tests
- `SELECT sorte, einnahmen FROM kasse` → `VALUES ('Brownie', 18), ('Käsekuchen', 16)`
- `INSERT INTO verkauf VALUES ('Zupfkuchen', 3, 5); SELECT sorte, einnahmen FROM kasse` → `VALUES ('Zupfkuchen', 20), ('Brownie', 18), ('Käsekuchen', 16)`

## Tipps
1. `GROUP BY sorte` macht aus allen Zeilen einer Sorte eine einzige.
2. `SUM(…)` zählt innerhalb der Gruppe zusammen, auch ganze Rechnungen.
3. `WHERE` filtert vor dem Gruppieren. Danach filterst du mit `HAVING`.

## Spickzettel
**Gruppieren:** eine Zeile pro Gruppe, dazu `SUM`, `COUNT`, `AVG`, `MIN` oder `MAX`.
```sql
SELECT stadt, COUNT(*) AS anzahl
FROM gaeste
GROUP BY stadt
HAVING COUNT(*) > 1;
```

## Handbuch
- [GROUP BY und HAVING](https://www.sqlite.org/lang_select.html#resultset)
- [SUM, COUNT und Co.](https://www.sqlite.org/lang_aggfunc.html)
