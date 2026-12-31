# Projektlog

Alle Änderungen an diesem Projekt, chronologisch, neuester Eintrag unten. Gepflegt von Tobias Lorsbach. Einträge werden nicht nachträglich geändert oder gelöscht, Korrekturen kommen als neuer Eintrag.

Umfang: Website, Inhalte, Cluster und Server, Backend und Daten, DNS und Mail, Abhängigkeiten, Konfiguration und Releases.

---

### 2026-12-31 09:00 · Website

- **Was:** Projekt angelegt. Programmierschule „Klammer auf!“ als reine Vue-App mit Vite und Tailwind v4, ohne Server. JavaScript, TypeScript, Python und PHP laufen im Browser, mit Debugger zum Vor- und Zurückspulen und 24 Aufgaben in drei Leveln.
- **Warum:** Programmieren wach halten, in Häppchen von zehn Minuten
- **Wo:** `src/engine`, `src/components`, `aufgaben`
- **Ergebnis:** lokal. Laufzeiten und alle Aufgaben mit `pnpm test` geprüft, noch nicht im Browser angesehen

### 2026-12-31 09:15 · Website

- **Was:** Sterne je Aufgabe (drei ohne Hilfe, zwei mit Tipps, einer mit Lösung) und Käfersammlung auf der Startseite eingebaut. Jede Bug-Jagd bringt einen eigenen Käfer. „Neu anfangen“ klappt auch die Tipps wieder zu.
- **Warum:** mehr Spielspaß, und die abgeschriebene Lösung soll nicht so viel zählen wie die eigene
- **Wo:** `src/lib/progress.ts`, `src/components`, `src/art/Bug.vue`, `aufgaben`
- **Ergebnis:** lokal, mit `pnpm test` geprüft, noch nicht im Browser angesehen

### 2026-12-31 09:25 · Inhalt

- **Was:** Wissenssnacks eingebaut, fünf je Sprache: kurzer Code mit überraschendem Ergebnis, erst raten, dann laufen lassen, dann Auflösung. Erreichbar unten an jedem Turm.
- **Warum:** Wunsch nach kleinen Wissenshappen für jede Sprache
- **Wo:** `snacks`, `src/lib/snacks.ts`, `src/components/SnackPanel.vue`
- **Ergebnis:** lokal, alle Ausgaben mit `pnpm test` geprüft, noch nicht im Browser angesehen

### 2026-12-31 09:35 · Inhalt

- **Was:** Ausführliche README mit Titelbild für die Veröffentlichung geschrieben
- **Warum:** Das Repo soll öffentlich werden
- **Wo:** `README.md`, `docs/figuren.svg`
- **Ergebnis:** fertig, eine Lizenz ist noch offen

### 2026-12-31 09:10 · Sonstiges

- **Was:** MIT-Lizenz auf Tobias Lorsbach angelegt, in README und package.json eingetragen
- **Warum:** Das Repo soll öffentlich werden, andere sollen den Code nutzen dürfen
- **Wo:** `LICENSE`, `README.md`, `package.json`
- **Ergebnis:** fertig

### 2026-12-31 09:15 · Website

- **Was:** PHP startete im Browser nicht. Der PHP-Parser braucht beim Laden einen Wert, den es nur in Node gibt, der wird jetzt mitgegeben.
- **Warum:** Fehler, gemeldet beim ersten Ausprobieren
- **Wo:** `src/engine/process-shim.ts`, `src/engine/instrument-php.ts`, `tests/browser.test.ts`
- **Ergebnis:** behoben, kompletter PHP-Ablauf in einer nachgebauten Worker-Umgebung geprüft

### 2026-12-31 09:20 · Website

- **Was:** Veröffentlichung vorbereitet: Docker-Image, Webserver-Einstellungen mit Sicherheitsregeln und automatischer Bau bei jedem Push auf `main`. Python und PHP werden gepackt ausgeliefert.
- **Warum:** Die Schule soll unter klammerauf.deploy.tobeworks.de erreichbar sein
- **Wo:** `Dockerfile`, `nginx.conf`, `security-headers.conf`, `.github/workflows/docker-build.yml`, dazu die Cluster-Dateien im Netcup-Repo
- **Ergebnis:** Build und Image lokal in Chrome geprüft, alle vier Sprachen und der Debugger laufen. Noch nicht online

### 2026-12-31 09:21 · Website

- **Was:** In jeder Aufgabe steht jetzt, wie es geht: Lösung in den Editor schreiben, „Los!“ drücken, bei lauter grünen Tests gibt es Sterne. Läuft noch der unveränderte Startcode, sagt die Figur das.
- **Warum:** Beim ersten Ausprobieren war unklar, wo die Lösung hingehört und woher die Sterne kommen
- **Wo:** `src/components/WorkshopView.vue`
- **Ergebnis:** lokal geändert, noch nicht online

### 2026-12-31 09:26 · Cluster

- **Was:** Die Schule ist online. App auf dem Cluster angelegt, mit HTTPS und automatischer Aktualisierung nach jedem Push auf `main`.
- **Warum:** Die Schule soll öffentlich erreichbar sein
- **Wo:** https://klammerauf.deploy.tobeworks.de
- **Ergebnis:** live in Chrome geprüft, alle vier Sprachen, Debugger und Sterne funktionieren

### 2026-12-31 09:29 · Inhalt

- **Was:** Link zur Live-Seite oben in die README eingetragen
- **Warum:** Wer das Repo findet, soll die Schule sofort ausprobieren können
- **Wo:** `README.md`
- **Ergebnis:** fertig

### 2026-12-31 09:54 · Sonstiges

- **Was:** GitHub-Repo mit Beschreibung, Link zur Live-Seite und Schlagwörtern versehen
- **Warum:** Das Repo soll auf GitHub gefunden und sofort verstanden werden
- **Wo:** https://github.com/Tobeworks/klammerauf-coding-school
- **Ergebnis:** fertig

### 2026-12-31 10:28 · Inhalt

- **Was:** Zwei neue Türme: SQL und Lua, je sechs Aufgaben und fünf Wissenssnacks, mit eigener Figur und Debugger. Damit gibt es 36 Aufgaben in sechs Sprachen und elf Bug-Jagden.
- **Warum:** Wunsch nach weiteren Türmen
- **Wo:** `aufgaben/sql`, `aufgaben/lua`, `snacks`, `src/engine`, `src/art`, neue Pakete `sql.js` und `wasmoon`
- **Ergebnis:** alle Lösungen und Snacks mit `pnpm test` geprüft

### 2026-12-31 10:28 · Website

- **Was:** Vorschaubild für geteilte Links, dazu Titel und Text für LinkedIn und Co.
- **Warum:** Geteilte Links erschienen bisher ohne Bild
- **Wo:** `public/vorschau.png`, `index.html`
- **Ergebnis:** fertig, wirkt nach dem nächsten Deployment

### 2026-12-31 10:33 · Website

- **Was:** Handy-Modus: Aufgabe, Code und Ergebnis auf eigenen Reitern, „Los!“ immer unten erreichbar, Leiste mit Klammern und Sonderzeichen über der Tastatur, Türme auf der Startseite zum Wischen. Außerdem hat jeder der 30 Wissenssnacks jetzt einen Teil „Jetzt du“: Code selbst ändern und Zeile für Zeile sehen, was stimmt und was nicht.
- **Warum:** Ein Turm soll in der Mittagspause am Handy lösbar sein, und bei den Snacks soll man selbst schreiben können
- **Wo:** `src/components`, `src/lib`, `snacks`, `README.md`
- **Ergebnis:** 198 Tests bestanden, in Chrome in Handygröße und am Desktop durchgespielt. Auf einem echten Handy noch nicht geprüft.

### 2026-12-31 10:40 · Inhalt

- **Was:** JavaScript, TypeScript, Python und PHP haben je einen zweiten Turm mit sechs neuen Aufgaben. Lua ist wieder entfernt. Es gibt jetzt 54 Aufgaben in fünf Sprachen, 14 Bug-Jagden und 25 Wissenssnacks. Bei falschen Ergebnissen erklärt ein Satz, was daran nicht stimmt. Vorschaubild und GitHub-Beschreibung sind angepasst.
- **Warum:** Die neuen Türme waren für die vorhandenen Sprachen gedacht, SQL darf bleiben. Beim Lösen soll man sehen, was falsch ist.
- **Wo:** `aufgaben`, `snacks`, `src`, `public/vorschau.png`, `README.md`, GitHub-Repo
- **Ergebnis:** alle Tests bestanden, in Chrome am Desktop und in Handygröße geprüft

### 2026-12-31 13:57 · Dokumentation

- **Was:** Fünf Screenshots in der README: Startseite und Debugger am Desktop, dazu Turm, Code und Ergebnis in der Handy-Ansicht
- **Warum:** Auf GitHub soll man sofort sehen, wie die Schule aussieht
- **Wo:** `README.md`, `docs/bilder`
- **Ergebnis:** fertig, auf GitHub sichtbar nach dem nächsten Push

### 2026-12-31 14:09 · Website

- **Was:** Die Schule gibt es jetzt auf Deutsch und Englisch: Oberfläche, Fehlermeldungen, alle 54 Aufgaben und 25 Wissenssnacks. Standard bleibt Deutsch, umgeschaltet wird oben auf der Startseite oder mit `?lang=en`. Der Fortschritt zählt in beiden Sprachen, angefangener Code wird je Sprache getrennt gespeichert. README, Anleitung für eigene Aufgaben, Screenshots, Code-Kommentare und GitHub-Beschreibung sind auf Englisch.
- **Warum:** Das öffentliche Repo soll auch für Leute ohne Deutschkenntnisse verständlich sein
- **Wo:** `src`, `tests`, `exercises` (vorher `aufgaben`), `snacks`, `docs/images` (vorher `docs/bilder`), `README.md`, GitHub-Repo
- **Ergebnis:** 470 Tests bestanden, in Chrome beide Sprachen und das Umschalten geprüft. Online nach dem nächsten Push.

### 2026-12-31 14:11 · Inhalt

- **Was:** In der englischen Fassung heißt die Käfersammlung jetzt „bug collection“, die Käfer tragen „Bug“ im Namen
- **Warum:** „Bug“ ist im Englischen das übliche Wort und behält das Wortspiel
- **Wo:** `src`, `exercises/en`, `README.md`
- **Ergebnis:** fertig, online nach dem nächsten Push
