---
titel: Kein Anschluss
art: bug
kaefer: NULL-Nager
---
Linus und Grace haben keine Telefonnummer hinterlassen. Die Abfrage soll genau diese Gäste finden, sie findet aber niemanden.

Bring `ohne_nummer` dazu, die beiden zu nennen.

## Start
```sql
CREATE TABLE gaeste (name TEXT, telefon TEXT);
INSERT INTO gaeste VALUES ('Ada', '0611 42'), ('Linus', NULL), ('Grace', NULL);

CREATE VIEW ohne_nummer AS
SELECT name
FROM gaeste
WHERE telefon = NULL
ORDER BY name;

SELECT * FROM ohne_nummer;
```

## Lösung
```sql
CREATE TABLE gaeste (name TEXT, telefon TEXT);
INSERT INTO gaeste VALUES ('Ada', '0611 42'), ('Linus', NULL), ('Grace', NULL);

CREATE VIEW ohne_nummer AS
SELECT name
FROM gaeste
WHERE telefon IS NULL
ORDER BY name;

SELECT * FROM ohne_nummer;
```

## Tests
- `SELECT * FROM ohne_nummer` → `VALUES ('Grace'), ('Linus')`
- `INSERT INTO gaeste VALUES ('Bjarne', ''); SELECT COUNT(*) FROM ohne_nummer` → `VALUES (2)`

## Tipps
1. `NULL` heißt „unbekannt“. Ist etwas Unbekanntes gleich etwas Unbekanntem? SQL sagt: keine Ahnung.
2. Ein Vergleich mit `=` und `NULL` ist nie wahr. Es gibt dafür einen eigenen Ausdruck.
3. `IS NULL` fragt, ob etwas fehlt.

## Spickzettel
**NULL:** kein Wert, also weder 0 noch leerer Text.
```sql
WHERE preis IS NULL
WHERE preis IS NOT NULL
```
**Ersatzwert:** `COALESCE(preis, 0)` nimmt den ersten Wert, der nicht `NULL` ist.

## Handbuch
- [IS und IS NOT](https://www.sqlite.org/lang_expr.html#isisnot)
- [NULL in SQLite](https://www.sqlite.org/nulls.html)
