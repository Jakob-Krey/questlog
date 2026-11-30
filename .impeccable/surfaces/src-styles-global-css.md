---
version: 1
slug: "src-styles-global-css"
primary_target: "src/styles/global.css"
related_targets: ["src/components"]
---

Scope: gesamte App-Oberfläche (alle Seiten, global.css). Mode: Operate.
Task: Zeit gegen Quests erfassen, abhaken, auswerten; täglich, oft am Handy (installierte PWA) und am Mac.
Constraints: Funktion, Texte und Layout bleiben; nur die visuelle Welt wird ersetzt.

## Direction contract
THESIS: Tiefe entsteht nur aus Flächenhelligkeit, nie aus Linien. Verweigert wird die Notizbuch-Optik mit 1px-Rahmen um jede Karte, jedes Feld, jede Zeile.
OWN-WORLD: Immer dunkel. Nahezu schwarzer Grund, darüber drei Grauflächen-Stufen (Karte, Feld/Button, Hover). Ein kräftiges, gesättigtes Grün als einzige Akzentfarbe, gefüllt nur für die Hauptaktion und Fortschritt. Pillenförmige Buttons ohne Rahmen, Karten werden beim Überfahren heller, laufende Quest als grün getönte Fläche statt Ring. Fette, eng gesetzte Überschriften im System-Sans.
STORY: Jakob sieht sofort, welche Quest läuft (grüne Fläche), wie weit die Woche ist (grüne Balken), und startet/stoppt mit einer gefüllten Pille.
FIRST VIEWPORT: Übersicht: Kopfzeile flach auf dem Grund, darunter Raster dunkelgrauer Karten mit Titel, Ziel, Ist/Soll, grünem Balken und Start-Pille; mobil Tab-Leiste tiefschwarz unten.
FORM: seed: none (pinned) – „eher so wie bei spotify, keine richtigen Borders sondern nur mit dem Hintergrund der jeweiligen Elemente spielen“; Antworten: immer dunkel, kräftiges Grün à la Spotify.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
