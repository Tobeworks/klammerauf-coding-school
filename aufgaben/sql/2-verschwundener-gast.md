---
titel: Der verschwundene Gast
art: bug
kaefer: Join-Schlucker
---
Drei Gäste sitzen im Café, die Liste zeigt aber nur zwei. Linus hat noch nichts bestellt und ist einfach weg.

Sorg dafür, dass `uebersicht` alle Gäste nennt. Wer nichts bestellt hat, steht mit 0 da.

## Start
```sql
CREATE TABLE gaeste (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (gast_id INTEGER, was TEXT);
INSERT INTO gaeste VALUES (1, 'Ada'), (2, 'Linus'), (3, 'Grace');
INSERT INTO bestellungen VALUES (1, 'Tee'), (1, 'Keks'), (3, 'Kakao');

CREATE VIEW uebersicht AS
SELECT name, COUNT(*) AS anzahl
FROM gaeste
JOIN bestellungen ON gast_id = id
GROUP BY id
ORDER BY id;

SELECT * FROM uebersicht;
```

## Lösung
```sql
CREATE TABLE gaeste (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE bestellungen (gast_id INTEGER, was TEXT);
INSERT INTO gaeste VALUES (1, 'Ada'), (2, 'Linus'), (3, 'Grace');
INSERT INTO bestellungen VALUES (1, 'Tee'), (1, 'Keks'), (3, 'Kakao');

CREATE VIEW uebersicht AS
SELECT name, COUNT(was) AS anzahl
FROM gaeste
LEFT JOIN bestellungen ON gast_id = id
GROUP BY id
ORDER BY id;

SELECT * FROM uebersicht;
```

## Tests
- `SELECT * FROM uebersicht` → `VALUES ('Ada', 2), ('Linus', 0), ('Grace', 1)`
- `DELETE FROM bestellungen; SELECT * FROM uebersicht` → `VALUES ('Ada', 0), ('Linus', 0), ('Grace', 0)`

## Tipps
1. Ein normaler `JOIN` behält nur Zeilen, die auf beiden Seiten einen Partner haben.
2. `LEFT JOIN` behält alle von links. Wo rechts nichts ist, steht `NULL`.
3. Steht Linus jetzt mit 1 da? `COUNT(*)` zählt Zeilen, `COUNT(spalte)` nur Werte, die nicht `NULL` sind.

## Spickzettel
**LEFT JOIN:** alles von links, rechts notfalls `NULL`.
```sql
SELECT autor.name, buch.titel
FROM autor
LEFT JOIN buch ON buch.autor_id = autor.id;
```
**COUNT(*)** zählt Zeilen, **COUNT(spalte)** zählt vorhandene Werte.

## Handbuch
- [JOIN](https://www.sqlite.org/lang_select.html#fromclause)
- [COUNT](https://www.sqlite.org/lang_aggfunc.html#count)
