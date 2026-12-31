# Eigene Aufgaben

Eine Aufgabe ist eine Markdown-Datei. Datei ablegen, fertig: Sie steht sofort im Turm.

- **Ordner** = Sprache: `javascript`, `typescript`, `python`, `php`, `sql`
- **Dateiname** = `level-name.md`, zum Beispiel `2-mein-raetsel.md`. Level 4 und höher gehen auch, der Turm wächst dann.

Am einfachsten kopierst du eine vorhandene Datei. Aufbau:

````markdown
---
titel: Mein Rätsel
turm: 2             (nur für den zweiten Turm, sonst weglassen)
art: bug            (nur bei Bug-Jagd, sonst weglassen)
kaefer: Mein Käfer  (nur bei Bug-Jagd: so heißt er in der Sammlung)
---
Die Geschichte und was zu tun ist.

## Start
```python
Code, der am Anfang im Editor steht
```

## Lösung
```python
Eine Lösung, die alle Tests besteht
```

## Tests
- `funktion(1)` → `2`

## Tipps
1. Erster Tipp, eine Zeile
2. Zweiter Tipp

## Spickzettel
Kurze Erklärung in Markdown.

## Handbuch
- [Titel](https://…)
````

Links und rechts vom `→` steht Code in der Sprache der Aufgabe. Verglichen wird streng: `3` und `3.0` sind verschieden.

Bei TypeScript gibt es zusätzlich `## Typprüfung` mit Code, der beim Prüfen der Typen angehängt wird. `// @ts-expect-error` heißt dort: Die nächste Zeile muss TypeScript ablehnen.

Bei SQL steht links eine Abfrage und rechts das erwartete Ergebnis, zum Beispiel `VALUES ('Ada', 3), ('Linus', 1)`. Links dürfen vorher auch Daten geändert werden, der nächste Test merkt davon nichts.

`pnpm test` prüft alle Aufgaben: Die Lösung muss bestehen, der Startcode nicht.
