---
name: Questlog
description: Persönliches Zeittracking für große Ziele – immer dunkel, Tiefe nur aus Flächenhelligkeit.
colors:
  bar: "#000000"
  bg: "#121212"
  surface: "#1c1c1c"
  surface-hover: "#242424"
  surface-2: "#2a2a2a"
  surface-3: "#363636"
  surface-4: "#424242"
  track: "#3a3a3a"
  text: "#f4f4f4"
  muted: "#a8a8a8"
  accent: "#1fd36a"
  accent-hover: "#3be27f"
  accent-text: "#06170d"
  accent-soft: "rgb(31 211 106 / 0.14)"
  accent-wash: "#17271d"
  accent-wash-hover: "#1c3024"
  warn: "#f3727f"
  warn-hover: "#f68b96"
  warn-text: "#1f0508"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "2.8rem"
    fontWeight: 700
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  headline-focus:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "2.2rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    letterSpacing: "-0.01em"
  figure:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  clock:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 600
    fontFeature: "tnum"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
  meta:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
rounded:
  md: "8px"
  lg: "12px"
  pill: "99px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
components:
  button-default:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "9px 18px"
  button-default-hover:
    backgroundColor: "{colors.surface-3}"
  button-in-container:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "9px 18px"
  button-in-container-hover:
    backgroundColor: "{colors.surface-4}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-text}"
    rounded: "{rounded.pill}"
    padding: "9px 18px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-primary-disabled:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.muted}"
  button-danger:
    backgroundColor: "{colors.warn}"
    textColor: "{colors.warn-text}"
    rounded: "{rounded.pill}"
    padding: "9px 18px"
  button-danger-hover:
    backgroundColor: "{colors.warn-hover}"
  button-link:
    textColor: "{colors.muted}"
    padding: "4px 6px"
  filter-pill-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-text}"
    rounded: "{rounded.pill}"
    padding: "7px 16px"
  input:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
  input-hover:
    backgroundColor: "{colors.surface-3}"
  input-in-panel:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
  input-in-panel-hover:
    backgroundColor: "{colors.surface-4}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: "18px"
  card-hover:
    backgroundColor: "{colors.surface-hover}"
  card-running:
    backgroundColor: "{colors.accent-wash}"
    rounded: "{rounded.lg}"
  card-running-hover:
    backgroundColor: "{colors.accent-wash-hover}"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "20px"
  list-row:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
  progress-track:
    backgroundColor: "{colors.track}"
    rounded: "{rounded.pill}"
    height: "6px"
  progress-fill:
    backgroundColor: "{colors.accent}"
    rounded: "{rounded.pill}"
  nav-item-active:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  tabbar:
    backgroundColor: "{colors.bar}"
    textColor: "{colors.muted}"
  timerbar-running:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.text}"
  notice:
    backgroundColor: "{colors.text}"
    textColor: "{colors.bg}"
    rounded: "{rounded.lg}"
    padding: "10px 8px 10px 14px"
  notice-error:
    backgroundColor: "{colors.warn}"
    textColor: "{colors.warn-text}"
  tick-mark:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.muted}"
    size: "20px"
  tick-mark-done:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-text}"
---

# Design System: Questlog

## Overview

**Creative North Star: "Licht im Dunkeln"**

Questlog ist immer dunkel. Ein nahezu schwarzer Grund trägt eine Leiter aus Grauflächen; jede Stufe heller heißt „liegt weiter vorn“. Es gibt keine Rahmen, keine Trennlinien, keine Konturen als Schmuck: Karten, Felder, Zeilen und Buttons grenzen sich allein dadurch ab, dass ihre Fläche heller ist als die darunter. Die Notizbuch-Optik mit 1px-Rahmen um jede Karte, jedes Feld und jede Zeile ist ausdrücklich verworfen.

Über diesem stillen Grau spricht genau eine Farbe: ein kräftiges, gesättigtes Grün. Es füllt nur, was zählt – die Hauptaktion als Pille, den Wochenfortschritt als Balken, den aktiven Filter und erledigte Haken. Läuft eine Quest, färbt sich ihre ganze Fläche grün getönt; man sieht auf einen Blick, wo die Zeit gerade hinfließt. Rot gibt es nur für Stopp, Löschen und Fehler.

Die Typografie ist das System-Sans, fett und eng gesetzt in Überschriften, mit tabellarischen Ziffern für jede Zahl. Bedienelemente sind Pillen, Behälter sanft gerundete Rechtecke. Das Werkzeug soll sich auf Mac und Handy wie eine native, dunkle Medien-App anfühlen: ruhig, dicht, mit einem einzigen grünen Signal.

**Key Characteristics:**
- Immer dunkel (`color-scheme: dark`), kein heller Modus.
- Keine Rahmen, keine Trennlinien; Tiefe und Gruppierung nur über Flächenhelligkeit.
- Ein Bedienelement liegt immer eine Stufe heller als sein Behälter.
- Genau eine Akzentfarbe: Grün, gefüllt nur für Hauptaktion, Fortschritt, aktiven Filter.
- Pillenförmige Buttons, 12px-Behälter, 8px-Felder und -Zeilen.
- Laufende Quest als grün getönte Fläche, nicht als Ring.
- Eine Schriftfamilie (System-Sans), Zahlen in tabellarischen Ziffern.

## Colors

Eine Graustufen-Leiter von Schwarz bis Mittelgrau, dazu ein leuchtendes Grün als einzige Stimme und ein weiches Rot nur für Stopp.

### Primary
- **Signalgrün** (`accent`): Gefüllte Hauptaktion („Start“, „Quest anlegen“, Speichern), Füllung der Fortschritts- und Auswertungsbalken, aktive Filter-Pille, erledigter Haken auf der Quest-Seite, Füllstand der Schritt-Linie, pulsierender Aufnahmepunkt, Links, Einfügemarke, Checkbox-Akzent. Auch der Minutenzeiger im App-Icon.
- **Signalgrün hell** (`accent-hover`): Hover der gefüllten Hauptaktion.
- **Grün-Schwarz** (`accent-text`): Text und Haken auf grüner Füllung.
- **Grün-Schleier** (`accent-soft`): Nur Textauswahl (`::selection`).
- **Grün getönte Fläche** (`accent-wash`, Hover `accent-wash-hover`): Fläche der laufenden oder pausierten Quest-Karte und der laufenden Timer-Leiste. Der Zustand „läuft“ wird als Fläche gezeigt, nie als Ring oder Rahmen.

### Secondary
- **Weiches Signalrot** (`warn`, Hover `warn-hover`, Text `warn-text`): Stopp-Button, Löschen, Fehlertexte, Fehlermeldungen.

### Neutral
Die Flächen-Leiter, von hinten nach vorn:
- **Tiefschwarz** (`bar`): Kopfzeile, mobile Tab-Leiste, `theme-color`, iOS-Statusleiste („black“). Liegt tiefer als der Grund.
- **Grund** (`bg`): Seitenhintergrund, Manifest-Hintergrund, Grund des App-Icons.
- **Fläche** (`surface`): Karten, Panels, ruhende Timer-Leiste, Sitzungs- und Tabellenzeilen.
- **Fläche Hover** (`surface-hover`): Karten und Sitzungszeilen beim Überfahren.
- **Fläche 2** (`surface-2`): Bedienelemente direkt auf dem Grund (Buttons, Felder), Meilenstein-Zeilen im Bearbeiten-Formular, aktiver Navigationspunkt, Offline-Pille.
- **Fläche 3** (`surface-3`): Bedienelemente in einem Behälter (Panel, Karte, Timer-Leiste), Hover der Elemente auf `surface-2`, offener Haken, Badges, gesperrte Hauptaktion.
- **Fläche 4** (`surface-4`): Hover der Elemente auf `surface-3`.
- **Spur** (`track`): Unbefüllter Teil von Fortschrittsbalken und Schritt-Linie.
- **Weiß** (`text`): Fließtext, Titel, aktive Navigation, Fokusring, Fläche der Meldungen.
- **Grau** (`muted`): Sekundärtext – Beschriftungen, Ziele auf Karten, Meta-Zeilen, inaktive Navigation, Link-Buttons, Schrittnummern, erledigte Einträge.
- **Schleier** (`on-wash`, `on-wash-hover`, `on-wash-2`, `on-wash-2-hover`): halbtransparentes Weiß für Felder, Buttons und Balkenspur auf der grün getönten Laufend-Fläche, damit sie den Grünton behalten statt grau aufzusetzen. `on-light-hover` ist das dunkle Gegenstück für Buttons auf der hellen Meldung.

### Named Rules
**The One Voice Rule.** Grün ist die einzige Akzentfarbe. Gefüllt wird es nur für die Hauptaktion, den Fortschritt und den aktiven Filter (dazu als Zustandsmarke: erledigter Haken, Aufnahmepunkt). Pro Bereich ist höchstens ein Button grün; alles andere bleibt auf der Grau-Leiter.

**The Red Means Stop Rule.** Signalrot (`warn`) steht ausschließlich für Stoppen, Löschen und Fehler – nie für Hervorhebung. Der Stopp-Button ist per Produktentscheidung rot gefüllt.

**The Always Dark Rule.** Es gibt nur das dunkle Schema (`color-scheme: dark`). Keine Hell/Dunkel-Wertepaare, kein `prefers-color-scheme`-Zweig; Kopf- und Statusleiste sind schwarz.

## Typography

**Body Font:** Systemschrift (-apple-system / BlinkMacSystemFont / Segoe UI / system-ui, sans-serif)

**Character:** Eine einzige, native Schriftfamilie. Überschriften fett (700–800) und eng gesperrt (bis −0.025em), damit sie auf dem dunklen Grund kräftig stehen; Hierarchie entsteht über Größe und Gewicht, nie über Schriftwechsel.

### Hierarchy
- **Display** (700, 2.8rem, −0.02em, tabellarisch): Laufende Uhr auf der Quest-Seite.
- **Headline Focus** (800, 2.2rem, Zeilenhöhe 1.15): Quest-Name auf der Quest-Seite.
- **Headline** (800, 1.9rem, Zeilenhöhe 1.15, −0.025em): Seitentitel (`h1`), einer pro Seite.
- **Title** (700, 1.15rem, −0.01em): Abschnittsüberschriften (`h2`) und Quest-Namen auf Karten (max. zwei Zeilen).
- **Figure** (600, 1.35rem, tabellarisch): Ist-Stunden auf der Karte.
- **Clock** (600, 1.2rem, tabellarisch): Laufzeit in der Timer-Leiste.
- **Body** (400, 16px, Zeilenhöhe 1.5): Fließtext, Listen, Formulare; Ziele und Erklärtexte max. 65ch.
- **Label** (400, 0.9rem, Grau): Feldbeschriftungen über Eingaben, Ziel auf Karten (einzeilig).
- **Meta** (400, 0.85rem, Grau): Meta-Zeilen, „läuft“-Label, Tabellenköpfe (600).

### Named Rules
**The Tabular Numbers Rule.** Jede Dauer, Uhrzeit, Stunden- und Prozentzahl und jede Schrittnummer steht in tabellarischen Ziffern (`font-variant-numeric: tabular-nums`), in Tabellen rechtsbündig, damit Zahlen beim Ticken und untereinander nicht springen.

**The One Family Rule.** Es gibt keine zweite Schriftfamilie – auch nicht für Zahlen, Uhr oder Überschriften.

## Layout

Eine einzelne, zentrierte Spalte mit maximal 880px Breite und 16px Innenabstand. Oben liegt die tiefschwarze Kopfzeile flach über dem Grund (Marke, Pillen-Navigation, Einstellungen), darunter klebt die Timer-Leiste, solange ein Timer läuft. Safe-Area-Abstände (`env(safe-area-inset-*)`) sind oben und unten berücksichtigt.

Quest-Karten liegen in einem automatisch umbrechenden Raster (Spalten mindestens 260px, 12px Abstand). Abstände folgen der Skala 4 / 8 / 12 / 16 / 20px; Panels haben 20px Innen- und 16px Außenabstand, Karten 18px Innenabstand. Listenzeilen stehen mit 4–6px Lücke untereinander – die Lücke auf dem Grund trennt sie, keine Linie.

Die Quest-Seite ist ablenkungsfrei: eigene, schmalere Spalte (640px), ohne Kopfzeile, Navigation und Timer-Leiste.

Unter 560px Breite wird die Navigation zur festen, tiefschwarzen Tab-Leiste in der Daumenzone (vier gleich breite Ziele à mindestens 48px), Notizfeld und Aktionen der Timer-Leiste rutschen in eine eigene volle Zeile, die Balkenspalte der Auswertung entfällt, und auf der Quest-Seite steht die Notiz allein, Pause und Stopp teilen sich die Zeile darunter.

## Elevation & Depth

Das System hat keine Linien und praktisch keine Schatten. Tiefe und Gruppierung entstehen nur über die Helligkeitsstufen der Flächen: `bar` < `bg` < `surface` < `surface-hover` < `surface-2` < `surface-3` < `surface-4`. Je heller, desto weiter vorn. Hover hebt ein Element eine Stufe an, statt einen Rahmen oder Schatten zu zeigen.

Die einzige schwebende Ebene sind die Meldungen unten: eine helle Fläche mit weichem Schatten, weil sie über beliebigem Inhalt liegen.

### Shadow Vocabulary
- **Meldung** (`--shadow-float`: `0 8px 28px rgb(0 0 0 / 0.5)`): Nur für Meldungen (Toasts), die frei über dem Inhalt schweben.

### Named Rules
**The No-Line Rule.** Keine Rahmen, keine Konturen als Schmuck, keine Trennlinien – nirgends. Abgrenzung und Gruppierung entstehen ausschließlich über Flächenhelligkeit und Lücken auf dem Grund. Erlaubte Ausnahmen sind Funktion, nicht Dekoration: der Fokusring (2px `text`) und die Schritt-Linie auf der Quest-Seite, die ein Datenbalken ist (ihre Füllung ist der Fortschritt), kein Rahmen.

**The One Step Brighter Rule.** Ein Bedienelement liegt immer eine Stufe heller als sein Behälter. Auf dem Grund sind Felder und Buttons `surface-2`; in einem Panel, einer Karte oder der Timer-Leiste `surface-3`; ihr Hover jeweils eine Stufe darüber (`surface-3` bzw. `surface-4`).

**The Wash Not Ring Rule.** Zustand färbt die Fläche, nicht den Rand: Eine laufende oder pausierte Quest bekommt die grün getönte Fläche (`accent-wash`), keinen Ring, keinen Rahmen, keinen Schatten.

## Shapes

Drei Formen, klar nach Rolle verteilt: Bedienelemente, die man drückt – Buttons, Navigationspunkte, Filter, Badges, Offline-Pille – sind vollständig runde Pillen (99px). Behälter – Karten, Panels, Meldungen – sind sanft gerundete Rechtecke (12px). Felder und Listenzeilen (Eingaben, Meilenstein- und Sitzungszeilen, Tabellenzeilen) haben 8px. Fortschritts- und Auswertungsbalken sind Pillen; Aufnahmepunkt und Haken-Marke sind Kreise. Kanten werden nie durch eine Linie gezogen, nur durch den Helligkeitssprung zur Umgebung.

## Components

### Buttons
Randlose Pillen; nur die wichtigste Aktion trägt Farbe.
- **Shape:** Pille (99px), Polsterung 9px × 18px, Gewicht 600, kein Umbruch. Drücken skaliert kurz auf 0.97.
- **Standard:** `surface-2` auf dem Grund, `surface-3` in Panel, Karte und Timer-Leiste; Hover eine Stufe heller.
- **Primary:** Signalgrün gefüllt, Text `accent-text`, Gewicht 700. Hover `accent-hover` und leichtes Anwachsen (1.03). Gesperrt (z. B. Start, solange ein anderer Timer läuft): neutrale `surface-3`-Fläche mit grauem Text statt blassem Grün.
- **Danger:** Signalrot gefüllt, Text `warn-text`, Gewicht 700. Für „Stopp“ und Löschen.
- **Link:** ohne Fläche, Grau, Polsterung 4px × 6px; Hover nur Textfarbe Weiß. Für „Abbrechen“ und Nebenaktionen.
- **Icon:** schmale Polsterung (6px × 8px) mit gezeichneten SVG-Icons aus `Icon.tsx` (24er-Raster, Strich 2px, runde Enden), immer mit `aria-label`.
- **Focus:** 2px weiße Kontur, 2px Abstand – die einzige erlaubte Kontur.
- **Disabled:** 45 % Deckkraft, normaler Cursor.
- **Touch:** Bei grobem Zeiger mindestens 44px hoch, Icon-Buttons auch 44px breit.

### Chips (Badges, Filter-Pillen)
- **Badge:** kleine Pille (0.75rem), `surface-3`-Fläche, grauer Text, neben Titeln (z. B. Status „pausiert“).
- **Filter-Pillen** (Woche / Monat / Quartal): einzeln stehende Pillen mit 8px Abstand, keine gerahmte Gruppe; die aktive Pille ist Signalgrün gefüllt.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** `surface` auf dem Grund; Hover `surface-hover`. Laufend/pausiert: `accent-wash`, Hover `accent-wash-hover`.
- **Shadow Strategy:** keine; siehe Elevation & Depth.
- **Border:** keine.
- **Internal Padding:** Karte 18px, Inhalte mit 8px Abstand gestapelt; Panel 20px. Panels dienen auch als Aufklappbereich (`details`) mit fetter Zusammenfassung.

### Inputs / Fields
- **Style:** volle Breite, randlos, `surface-2` (in Panels `surface-3`), 8px Radius, Polsterung 10px × 12px; Hover eine Stufe heller. Einfügemarke Signalgrün, Platzhalter Grau. Beschriftung als graues Label darüber, 4px Abstand.
- **In der laufenden Timer-Leiste:** Felder und Standard-Buttons liegen als leicht aufgehellte Schicht auf der grünen Fläche.
- **Focus:** 2px weiße Kontur ohne Abstand.
- **Checkbox:** 18px, Akzentfarbe Signalgrün; erledigte Einträge werden durchgestrichen und grau.

### Navigation
- **Desktop:** Pillen-Links in der tiefschwarzen Kopfzeile, Grau, Gewicht 600, Polsterung 6px × 14px; Hover Weiß; aktiv Weiß auf `surface-2`.
- **Mobile (unter 560px):** feste Tab-Leiste unten auf `bar`, vier gleich breite Ziele à mindestens 48px, 0.8rem; aktiv nur Weiß, ohne Fläche. Safe-Area berücksichtigt.

### Timer-Leiste (Signature Component)
Erscheint nur, solange ein Timer läuft oder pausiert ist, und klebt oben unter der Kopfzeile. Laufend auf `accent-wash`, pausiert auf `surface`. Links ein pulsierender grüner Punkt (10px, 1.6s; pausiert grau und ruhig; bei reduzierter Bewegung statisch), Quest-Titel und Laufzeit in Clock-Typografie, rechts Notizfeld, Pause und der rote Stopp-Button.

### Quest-Karte (Signature Component)
Name (Title, max. zwei Zeilen; selbst ein Button ohne Button-Optik), Ziel einzeilig in Grau, dann der Zahlenanker: Ist-Stunden groß (Figure) „von“ Soll, rechts die Prozentzahl (ab 100 % Grün). Darunter der 6px-Fortschrittsbalken (Spur `track`, Füllung Signalgrün, endet bei 100 %). Aktion unten links: grüne Start-Pille; auf der laufenden Karte rote Stopp-Pille mit Punkt und „läuft“. Die ganze Karte öffnet die Quest-Seite und wird beim Überfahren heller. Keine Meilensteine auf der Karte.

### Haken und Schritt-Linie (Quest-Seite, Signature Component)
Meilensteine und Schritte sind ganze Zeilen zum Abhaken, ohne Button-Fläche. Die Marke links ist ein 20px-Kreis: offen `surface-3` mit grauer Schrittnummer, Hover `surface-4`, erledigt Signalgrün mit gezeichnetem Haken; beim Drücken zieht sie sich kurz zusammen (0.88). Meilensteine stehen fett, erledigte Texte grau durchgestrichen. Neben den Schritten verläuft eine 2px-Linie, die sich von unten (Schritt 1) in Signalgrün anteilig zu den erledigten Schritten füllt (animiert 0.4s) – ein Datenbalken, kein Rahmen.

### Meldungen (Toasts)
Unten mittig über der Tab-Leiste: helle Fläche (`text`) mit dunklem Text, 12px Radius, Meldungs-Schatten. Bestätigungen mit unterstrichener Aktion „Rückgängig“, Fehler in Signalrot mit Ursache und nächstem Schritt. Ersetzt jedes `alert()`.

### Listenzeilen und Tabellen
Sitzungen und Auswertungszeilen sind einzelne `surface`-Flächen mit 8px Radius und 4px Lücke, Hover `surface-hover`; Meilenstein-Zeilen im Bearbeiten-Formular `surface-2`. Auswertungsbalken: 10px-Pillen in Signalgrün. Summenzeile Gewicht 800.

## Do's and Don'ts

### Do:
- **Do** Tiefe und Gruppierung nur über die Flächen-Leiter erzeugen (`bar` < `bg` < `surface` < `surface-hover` < `surface-2` < `surface-3` < `surface-4`).
- **Do** Bedienelemente eine Stufe heller als ihren Behälter setzen: auf dem Grund `surface-2`, in Panel, Karte und Timer-Leiste `surface-3`.
- **Do** Grün nur gefüllt für Hauptaktion, Fortschritt und aktiven Filter verwenden; pro Bereich höchstens einen grünen Button.
- **Do** laufende Quests als grün getönte Fläche (`accent-wash`) zeigen.
- **Do** Buttons als Pillen (99px), Behälter mit 12px, Felder und Zeilen mit 8px runden.
- **Do** alle Zeiten, Stunden und Prozente in tabellarischen Ziffern setzen, in Tabellen rechtsbündig.
- **Do** jede Farbe als Variable in `:root` von `global.css` anlegen und nur darüber verwenden.
- **Do** Bewegung bei `prefers-reduced-motion: reduce` abschalten.
- **Do** Fehler und Bestätigungen als Meldung unten zeigen – mit Ursache und nächstem Schritt, bei Timer-Aktionen mit „Rückgängig“.
- **Do** Touch-Ziele bei grobem Zeiger mindestens 44px groß machen.

### Don't:
- **Don't** Rahmen, Konturen als Schmuck oder Trennlinien einsetzen; einzige Kontur ist der Fokusring (2px `text`).
- **Don't** Zustände über Ringe oder Rahmen zeigen.
- **Don't** einen hellen Modus oder Hell/Dunkel-Wertepaare einführen.
- **Don't** eine zweite Akzentfarbe einbauen.
- **Don't** Signalrot für Hervorhebung nutzen; es bedeutet nur Stopp, Löschen oder Fehler.
- **Don't** Farbwerte direkt in Komponenten oder Regeln schreiben statt über die Variablen in `:root`.
- **Don't** `alert()` verwenden oder Unicode-Zeichen (← ↑ ✕ ✓) als Icons einsetzen; Icons kommen gezeichnet aus `Icon.tsx`.
- **Don't** eine zweite Schriftfamilie einführen.
