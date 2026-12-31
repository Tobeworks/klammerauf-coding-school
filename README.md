# Klammer auf!

Programmierschule für zwischendurch: JavaScript, TypeScript, Python und PHP im Browser, mit Aufgaben in Leveln und einem Debugger, der auch zurückspulen kann.

```bash
pnpm install
pnpm dev     # öffnet die Schule im Browser
pnpm test    # prüft alle Aufgaben und den Debugger
```

Alles läuft lokal, auch ohne Internet (nur die Handbuch-Links nicht). Fortschritt und Code liegen im Speicher des Browsers.

## Neue Aufgabe

Eine Markdown-Datei in `aufgaben/<sprache>/` legen, siehe [aufgaben/README.md](aufgaben/README.md).

## Aufbau

- `src/engine`: führt Code in Workern aus. Zum Debuggen zeichnet es jeden Schritt mit allen Variablen auf, in Python über `sys.settrace`, sonst über eingefügte Aufrufe.
- `src/components`, `src/art`: Oberfläche und Figuren
- `src/lib`: Aufgaben einlesen, Fortschritt, 10-Minuten-Runde
- `scripts/copy-runtimes.mjs`: legt Python und PHP vor jedem Start nach `public/laufzeit`
