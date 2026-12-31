# Klammer auf!

![Die Figuren der Schule: JavaScript, TypeScript mit Schutzhelm, die Schlange Python, der Elefant PHP, das Datenbankfass SQL und ein Käfer](docs/figuren.svg)

Eine Programmierschule für zwischendurch. Du übst JavaScript, TypeScript, Python, PHP und SQL in Häppchen von zehn Minuten, direkt im Browser und mit einem Debugger, der auch zurückspulen kann.

**Gleich ausprobieren: [klammerauf.deploy.tobeworks.de](https://klammerauf.deploy.tobeworks.de)**

*A playful, comic-style coding school that runs entirely in your browser. The interface and all exercises are in German.*

## So sieht es aus

![Startseite mit drei Türmen für JavaScript, TypeScript und Python, dazu Tagesserie und gesammelte Sterne](docs/bilder/start.webp)

Rechts schreibst du deine Lösung, darunter zeigt der Debugger bei jedem Schritt, was in den Variablen steckt:

![Aufgabe „Doppelte Socken“: links die Aufgabe, rechts der Code mit markierter Zeile, darunter der Debugger mit den Variablen](docs/bilder/werkstatt.webp)

Und so am Handy, für die Mittagspause:

| Turm aussuchen | Lösung schreiben | Sehen, was nicht stimmt |
|---|---|---|
| ![Python-Turm am Handy mit Sternen und Käfern](docs/bilder/handy-turm.webp) | ![Code am Handy, darunter die Leiste mit Klammern und Pfeilen](docs/bilder/handy-code.webp) | ![Ergebnis am Handy mit dem Hinweis „Alles da, nur die Reihenfolge stimmt nicht.“](docs/bilder/handy-ergebnis.webp) |

## Warum es das gibt

Wer viel mit KI programmiert, tippt immer weniger selbst. Irgendwann muss man bei einer einfachen Schleife kurz überlegen. „Klammer auf!“ ist das Gegenmittel: hinsetzen, eine Aufgabe lösen, fertig. Hier hilft dir keine KI, sondern Tipps, ein Spickzettel und der Debugger.

Die Schule richtet sich an Leute, die schon einmal programmiert haben und wieder reinkommen wollen. Ein kompletter Anfängerkurs ist sie nicht.

## Was drin ist

- **54 Aufgaben in fünf Sprachen und drei Leveln.** Jede Sprache hat ihre Türme, darin sind die Level übereinandergestapelt. Gesperrt ist nichts.
- **Bug-Jagden.** 14 Aufgaben bestehen aus kaputtem Code mit echten Klassikern, etwa der klebrigen Referenz in PHP oder dem veränderlichen Vorgabewert in Python. Jeder gefundene Fehler landet als Käfer in deiner Sammlung.
- **Debugger mit Rückwärtsgang.** Er zeigt jeden Schritt mit allen Variablen und hält Endlosschleifen an.
- **Sterne.** Drei gibt es ohne Hilfe, zwei mit Tipps, einen mit der Lösung. Das beste Ergebnis bleibt stehen.
- **Wissenssnacks.** 25 kurze Codeschnipsel mit überraschendem Ergebnis: raten, laufen lassen, Auflösung lesen. Danach heißt es „Jetzt du“: Du änderst den Code selbst, bis die Ausgabe stimmt, und siehst Zeile für Zeile, was noch abweicht.
- **Auch am Handy.** Aufgabe, Code und Ergebnis liegen auf eigenen Reitern, „Los!“ ist immer in Reichweite, und über der Tastatur gibt es eine Leiste mit Klammern und Sonderzeichen.
- **10-Minuten-Runde.** Drei gemischte Aufgaben mit Uhr. Ungelöstes und Leichtes kommt zuerst.
- **Spielwiese.** Ein leerer Spielplatz je Sprache, ganz ohne Aufgabe.
- **Hilfe.** Gestufte Tipps, ein Spickzettel zu jeder Aufgabe, Links zur passenden Stelle im Handbuch und deutsche Erklärungen zu häufigen Fehlermeldungen.
- **Klare Rückmeldung.** Stimmt ein Ergebnis nicht, siehst du, was erwartet war, was herauskam und woran es liegt, etwa „Alles da, nur die Reihenfolge stimmt nicht.“
- **Tagesserie.** Die Flamme zählt, wie viele Tage am Stück du geübt hast.

## Loslegen

Du brauchst [Node.js](https://nodejs.org) ab 22.12 und [pnpm](https://pnpm.io). Python und PHP musst du nicht installieren.

```bash
pnpm install
pnpm dev
```

Danach öffnet sich die Schule im Browser. Nimm einen aktuellen Browser.

| Befehl | Was er macht |
|---|---|
| `pnpm dev` | startet die Schule und öffnet sie |
| `pnpm test` | prüft Aufgaben, Snacks, Debugger und Fortschritt |
| `pnpm check` | prüft die Typen |
| `pnpm build` | baut eine statische Seite nach `dist` |
| `pnpm preview` | zeigt die gebaute Seite an |

Nach dem Installieren brauchst du kein Internet mehr, nur die Handbuch-Links führen nach draußen. Vor `pnpm test` muss einmal `pnpm dev` oder `pnpm runtimes` gelaufen sein, damit die Sprachen bereitliegen.

Die gebaute Seite ist auf die oberste Ebene einer Domain ausgelegt, nicht auf einen Unterordner.

## So bedienst du den Debugger

1. Drück „Debuggen“, oder bei einem gescheiterten Test auf „Ansehen“.
2. Geh mit den Pfeiltasten oder den Knöpfen vor und zurück, oder zieh am Regler.
3. Was sich gerade geändert hat, blinkt gelb. Listen siehst du als Fächer mit Index.
4. Ein Klick auf eine Zeilennummer springt zum nächsten Schritt in dieser Zeile.

`Strg + Enter` oder `⌘ + Enter` führt den Code aus. Im Editor rückt `Tab` ein. Mit `Esc` und danach `Tab` kommst du per Tastatur wieder heraus.

## Eigene Aufgaben

Eine Aufgabe ist eine Markdown-Datei. Leg sie in den Ordner der Sprache, und sie steht im Turm:

```text
aufgaben/
  python/
    2-mein-raetsel.md    ← Level 2
```

Die Ziffer am Anfang ist das Level. Mit einer 4 wächst der Turm um ein Stockwerk, mit `turm: 2` im Kopf der Datei steht die Aufgabe im zweiten Turm der Sprache. Der genaue Aufbau steht in [aufgaben/README.md](aufgaben/README.md), am einfachsten kopierst du eine vorhandene Datei.

`pnpm test` prüft jede Aufgabe automatisch: Die Musterlösung muss alle Tests bestehen, der Startcode darf es noch nicht.

## Eigene Wissenssnacks

Die Snacks einer Sprache stehen zusammen in einer Datei, zum Beispiel `snacks/python.md`. Ein neuer ist ein weiterer Abschnitt:

````markdown
## Vergleiche am Stück
Zwei Vergleiche in einem Atemzug. Geht das?
```python
x = 5
print(1 < x < 10)
```
```ausgabe
True
```
Python liest das wie in der Mathematik.

### Jetzt du
Angenehm ist es zwischen 18 und 24 Grad. Prüf beides in einem Vergleich.
```python
grad = 25
print(grad > 18)
```
```ausgabe
False
```
```loesung
grad = 25
print(18 < grad < 24)
```
````

Auf die Überschrift folgen Frage, Code, erwartete Ausgabe und Auflösung. Unter „Jetzt du“ stehen Aufgabe, Startcode, Zielausgabe und Lösung. `pnpm test` prüft beide Ausgaben, und dass der Startcode das Ziel noch nicht trifft.

## Wie es funktioniert

Es gibt keinen Server. Jede Sprache läuft in einem eigenen Web Worker, damit eine Endlosschleife nie die Seite einfriert.

| Sprache | Läuft mit | Wie der Debugger mitschreibt |
|---|---|---|
| JavaScript | dem Browser selbst | [acorn](https://github.com/acornjs/acorn) liest den Code, vor jede Anweisung kommt ein Aufruf |
| TypeScript | wie JavaScript, die Typen prüft der [TypeScript](https://www.typescriptlang.org)-Compiler | [ts-blank-space](https://github.com/bloomberg/ts-blank-space) ersetzt Typen durch Leerzeichen, danach wie JavaScript |
| Python 3.14 | [Pyodide](https://pyodide.org) | `sys.settrace` |
| SQL | [SQLite](https://www.sqlite.org) über [sql.js](https://github.com/sql-js/sql.js) | vor jeder Anweisung werden alle Tabellen gelesen |
| PHP 8.4 | [php-wasm](https://github.com/seanmorris/php-wasm) | [php-parser](https://github.com/glayzzle/php-parser) liest den Code, vor jede Anweisung kommt ein Aufruf |

Der Debugger hält das Programm nicht wirklich an. Er zeichnet einen kompletten Lauf auf und spielt ihn ab, deshalb kann er zurückspulen.

```text
aufgaben/      Aufgaben als Markdown
snacks/        Wissenssnacks als Markdown
src/engine/    Code ausführen, aufzeichnen und vergleichen
src/lib/       Aufgaben einlesen, Fortschritt, Runde, Adressen
src/components/  Oberfläche
src/art/       Figuren als SVG
scripts/       legt Python, PHP und die TypeScript-Typen nach public/laufzeit
tests/         Selbsttest
```

Die Oberfläche ist mit [Vue](https://vuejs.org), [Vite](https://vite.dev), [Tailwind CSS](https://tailwindcss.com) und [CodeMirror](https://codemirror.net) gebaut.

## Grenzen

- Der Debugger zeichnet höchstens 2.000 Schritte auf. Ein normaler Lauf endet nach sechs Sekunden.
- Eingaben mit `input()` und zusätzliche Pakete gibt es nicht. In PHP fehlt außerdem `mbstring`.
- In SQL prüfen die Tests das Ergebnis einer Abfrage, zum Beispiel auf eine View.
- TypeScript akzeptiert nur Syntax, die sich einfach entfernen lässt, also zum Beispiel kein `enum`.
- Dein Code läuft im Browser, aber nicht in einer abgeschotteten Umgebung. Führ nichts Fremdes aus, dem du nicht traust.

## Deine Daten

Fortschritt, Sterne und Code liegen nur im Speicher deines Browsers. Es gibt kein Konto, kein Tracking und keine Übertragung. Löschst du die Browserdaten, ist auch dein Fortschritt weg.

## Mitmachen

Neue Aufgaben und Snacks sind willkommen. Gut sind sie, wenn sie in ein paar Minuten lösbar sind, eine kleine Geschichte erzählen und etwas zeigen, das im Alltag wirklich vorkommt. Bitte lass vorher `pnpm test` laufen.

## Lizenz

[MIT](LICENSE), © 2026 Tobias Lorsbach. Du darfst den Code nutzen, ändern und weitergeben, solange der Lizenztext dabei bleibt.

Die verwendeten Pakete haben eigene Lizenzen, darunter Pyodide (MPL-2.0) und php-wasm (Apache-2.0 oder GPL-2.0). Die Schriften Lilita One und Recursive stehen unter der SIL Open Font License.
