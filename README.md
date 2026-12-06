# Akte P

Gamifiziertes Lernspiel (True-Crime-Detektivfälle) für die Prüfung „Allgemeine Psychologie und Klinische Psychologie“ in der Logopädie-Ausbildung.

- 10 Fälle, Beweisbuch, Cold Cases (Wiederholung von Fehlern), Personalakten, Prüfungssimulation
- Fortschritt wird im Browser gespeichert (localStorage)

## Aufbau
- `data/fallN.json` – Inhalte der Fälle, `data/theoretiker.json` – Personalakten
- `src/template.html` – Spiel-Engine
- `node build.js` – baut `index.html` (eine einzige, eigenständige Datei)
