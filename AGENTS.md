## Projektlog (bindend)

- Jede Veränderung an diesem Projekt wird in `docs/projektlog.md` protokolliert: Website, Inhalte, Cluster, Server, Backend, DNS, Mail, Abhängigkeiten, Konfiguration, Releases, Rollbacks.
- Du schreibst den Eintrag selbst, in derselben Runde wie die Änderung und vor der Meldung „fertig". Ohne Eintrag ist eine Änderung nicht fertig.
- Reines Lesen, Analysieren und Testen ohne Änderung kommt nicht ins Log.
- Format pro Eintrag: Überschrift `### JJJJ-MM-TT HH:MM · Bereich`, darunter Was, Warum, Wo, Ergebnis. Neuester Eintrag unten.
- Der Kunde liest mit: Klartext, keine Zugangsdaten oder Secret-Inhalte. Nie rückwirkend umschreiben, nichts löschen, Korrekturen als neuer Eintrag.
- Der Eintrag kommt in denselben Commit wie die Änderung. Bei Änderungen außerhalb des Repos (Cluster, Server, DNS) eigener Commit `docs: log <thema>`.
