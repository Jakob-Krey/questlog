# Changelog

## 2026-11-21 17:15 – Projekt-Setup und Changelog-Regel
- CLAUDE.md, docs/konzept.md, Skill /umsetzungsstand und Notification-Hook (.claude/settings.json) angelegt.
- CHANGELOG.md angelegt und Changelog-Regel in CLAUDE.md ergänzt.
- Offen: noch kein App-Code; nächster Schritt ist das Astro-Projekt plus Supabase-Tabelle quests.

## 2026-11-21 17:19 – Statuszeile eingerichtet (Test-Eintrag)
- Globale StatuszeBile in ~/.claude/settings.json mit Skript ~/.claude/statusline-command.sh eingerichtet.
- Anzeige: Ordner + Git-ranch, Modell, Kontext-Auslastung, Rate-Limits (5h/7d).
- Keine Projektdateien geändert; Eintrag dient zum Testen der Changelog-Regel.
## 2026-11-21 17:42 – Umstieg auf Firebase, Konzept freigegeben
- docs/konzept.md durch freigegebene Akzeptanzkriterien und Firestore-Datenmodell ersetzt (Questlog, Firebase statt Supabase).
- CLAUDE.md-Regeln und Skill /umsetzungsstand auf Firebase angepasst; Todoist und Done-Logbuch vorerst nicht im Umfang.
- Offen: Projektgerüst, Features, Deploy.

## 2026-11-21 18:05 – App-Grundgerüst mit allen Kernfunktionen
- Astro 7.3 (statisch, Preact-Inseln) mit Firebase Auth (Google) und Firestore inkl. Offline-Cache; Config über .env (PUBLIC_FIREBASE_*), .env.example angelegt.
- Seiten: Quests (Karten mit Wochenfortschritt, Meilensteine), Sitzungen (bearbeiten/nachtragen), Auswertung (Woche/Monat/Quartal), Wochenreflexion; globale Timer-Leiste mit Live-Sync, freiem Timer und Auto-Stopp nach 8 h.
- PWA: Manifest, Service Worker, Icons (scripts/icons.mjs); firestore.rules + firestore.indexes.json; Tests: 10 Unit-Tests (tests/unit), 5 Rules-Tests gegen Emulator (tests/rules).
- Hinweis: Astro 7.4 verlangt Node ≥ 22.22, lokal ist 22.18 installiert – daher auf 7.3.8 gepinnt.

## 2026-11-21 18:08 – Rules live, GitHub-Deploy vorbereitet
- Firestore Rules und Index für questlog-85f26 deployt (Zugriff nur auf eigene uid); Build auf build.format "file" umgestellt (kein Redirect /quest → /quest/).
- .github/workflows: Push auf main = Tests, Rules/Indexes, Hosting live; Pull Request = Tests und Vorschau-Kanal.
- Offen: GitHub-Repo anlegen, Secrets FIREBASE_SERVICE_ACCOUNT_QUESTLOG_85F26 und FIREBASE_ENV setzen, Dienstkonto braucht Rollen für Rules/Indexes; Google-Login auf Vorschau-URLs nur nach manueller Freigabe der Domain.

## 2026-11-21 18:10 – Mit GitHub verbunden
- Remote origin = github.com/Jakob-Krey/questlog, erster Commit e3edb00 auf main gepusht.
- Offen: Secrets FIREBASE_SERVICE_ACCOUNT_QUESTLOG_85F26 und FIREBASE_ENV fehlen noch, daher schlägt der erste Deploy-Lauf fehl (es wird nichts deployt).

## 2026-11-21 18:32 – Changelog-Regel überarbeitet, Todoist-Regel ergänzt
- CLAUDE.md: Abschnitt "Changelog" ersetzt (Einträge enden mit "Offen:" als Gesamtstand, Sitzungsstart per tail -30, keine TODO.md). Warum: Stand soll ohne Lesen der ganzen Datei erkennbar sein.
- CLAUDE.md: neuer Abschnitt "Aufgaben für mich (Todoist)": Aufgaben nur vorschlagen, erst nach Freigabe im Projekt "Questlog" anlegen.
- Todoist-Zugriff per MCP geprüft: funktioniert, ein Projekt "Questlog" gibt es dort aber noch nicht.
- Offen: GitHub-Secrets FIREBASE_SERVICE_ACCOUNT_QUESTLOG_85F26 und FIREBASE_ENV fehlen (Deploy schlägt fehl); Dienstkonto braucht Rollen für Rules/Indexes; Vorschau-Domains für Google-Login nicht freigegeben; Änderungen an firebase.json und neue Skills/skills-lock.json nicht committet; Todoist-Projekt "Questlog" fehlt.

## 2026-11-21 18:35 – Todoist-Projekt "Questlog" angelegt
- Leeres persönliches Projekt "Questlog" in Todoist angelegt; keine Aufgaben eingetragen (nur Projekt freigegeben).
- Keine Projektdateien geändert.
- Offen: GitHub-Secrets FIREBASE_SERVICE_ACCOUNT_QUESTLOG_85F26 und FIREBASE_ENV fehlen (Deploy schlägt fehl); Dienstkonto braucht Rollen für Rules/Indexes; Vorschau-Domains für Google-Login nicht freigegeben; Änderungen an firebase.json und neue Skills/skills-lock.json nicht committet.

## 2026-11-21 18:39 – Live-Fehler auth/invalid-api-key behoben
- Ursache: Der Live-Deploy von e3edb00 lief, bevor das Secret FIREBASE_ENV angelegt war, deshalb war apiKey im Bundle leer. Workflow (.env aus Secret) und Variablennamen PUBLIC_FIREBASE_* in .env, env.d.ts und firebase.ts waren korrekt.
- .github/workflows (merge + pull-request): neue Schritte prüfen vor dem Build, ob alle 6 Variablen gesetzt sind, und nach dem Build, ob der API-Key im Bundle steckt. Warum: Ein leeres Secret ließ den Build bisher still durchlaufen. Es werden keine Werte ausgegeben.
- Commit 586a9d5 auf main, Run 44931085634 komplett erfolgreich; Live-Bundle enthält den API-Key jetzt.
- Offen: Vorschau-Domains für Google-Login nicht freigegeben; Google-Login live noch nicht manuell getestet; gh CLI lokal nicht installiert (Run-Status nur über die öffentliche API); Änderungen an CLAUDE.md, firebase.json und neue Skills/skills-lock.json nicht committet.

## 2026-11-21 18:46 – gh CLI eingerichtet und Deploy-Log geprüft
- gh 2.105.0 ist installiert und als Jakob-Krey angemeldet; die Secrets FIREBASE_ENV und FIREBASE_SERVICE_ACCOUNT_QUESTLOG_85F26 sind vorhanden.
- Im Log von Run 44931085634 bestätigt: "Firebase-Config vollständig: 6/6" und "API-Key im Build enthalten: ja".
- Keine Projektdateien geändert.
- Offen: Vorschau-Domains für Google-Login nicht freigegeben; Google-Login live noch nicht manuell getestet; Änderungen an CLAUDE.md, firebase.json und neue Skills/skills-lock.json nicht committet.

## 2026-11-21 18:50 – Offene Nutzer-Aufgaben geschlossen
- Laut Nutzer ist der Google-Login live erledigt; die Freigabe der Vorschau-Domains entfällt bewusst.
- Todoist-Projekt "Questlog" ist leer, die beiden Aufgaben waren dort nie angelegt. Keine Projektdateien geändert.
- Offen: Änderungen an CLAUDE.md, firebase.json und neue Skills/skills-lock.json nicht committet; Google-Login in PR-Vorschauen funktioniert ohne Domain-Freigabe nicht (bewusst so entschieden).

## 2026-11-21 18:53 – PRODUCT.md per /impeccable init angelegt
- Neue Datei PRODUCT.md: Nutzer (nur Jakob), Zweck (Zeit gegen große Projektziele, keine Mini-To-dos), Positionierung gegenüber Toggl/Clockify, Funktionen, Begriffe, Produktprinzipien.
- Grundlage waren docs/konzept.md und Jakobs Antworten im Interview. Keine visuellen Festlegungen; DESIGN.md gibt es weiterhin nicht.
- Offen: Änderungen an CLAUDE.md, firebase.json, PRODUCT.md, neue Skills (inkl. impeccable) und skills-lock.json nicht committet; Live-Modus von impeccable nicht eingerichtet; DESIGN.md fehlt (/impeccable document); Google-Login in PR-Vorschauen geht ohne Domain-Freigabe nicht (bewusst so entschieden).

## 2026-11-21 18:58 – DESIGN.md per /impeccable document angelegt
- Neue Dateien DESIGN.md und .impeccable/design.json (Sidecar für das Live-Panel). Sie halten den Ist-Look aus global.css fest: Leitbild „Das Feldnotizbuch“, ruhig und zurückhaltend, Waldgrün als einziger Akzent, flach mit 1px-Linien, Systemschrift.
- Entscheidungen von Jakob: kein Gold in der Oberfläche (No Gold Rule); flach ist der Ist-Zustand, aber kein Verbot. Am Code wurde nichts geändert.
- Offen: Ungenutzte Variable --gold in global.css und Gold im App-Icon noch vorhanden; Änderungen an CLAUDE.md, firebase.json, PRODUCT.md, DESIGN.md, .impeccable/design.json, neue Skills (inkl. impeccable) und skills-lock.json nicht committet; Live-Modus von impeccable nicht eingerichtet; Google-Login in PR-Vorschauen geht ohne Domain-Freigabe nicht (bewusst so entschieden).

## 2026-11-21 19:03 – Design-Critique der Quest-Übersicht
- /impeccable critique für src/pages/index.astro (Overview.tsx) mit getrenntem Design-Review und Detektor-Lauf: 20/40 (akzeptabel), 2× P1, 3× P2. Snapshot unter .impeccable/critique/.
- P1: Auf dem Handy ist die Reflexion im Menü abgeschnitten und die Touch-Ziele sind kleiner als 44 px. Ein Quest-Wechsel beendet die laufende Sitzung ohne Rückmeldung. Am Code wurde nichts geändert.
- Einschränkung: Das Konto hat keine Quests, live war nur der Leerzustand zu sehen. Der Detektor fand 0 Treffer, das ist aber nur eine Untergrenze (TSX nur per Textsuche, Live-URL ohne Login). Das Browser-Overlay wurde wegen Mixed Content blockiert.
- Offen: Critique-Befunde (adapt, harden/clarify, layout, typeset/quieter, onboard) nicht umgesetzt; ungenutzte Variable --gold und Gold im App-Icon noch vorhanden; Änderungen an CLAUDE.md, firebase.json, PRODUCT.md, DESIGN.md, .impeccable/ (design.json, critique), neue Skills (inkl. impeccable) und skills-lock.json nicht committet; Live-Modus von impeccable nicht eingerichtet; Google-Login in PR-Vorschauen geht ohne Domain-Freigabe nicht (bewusst so entschieden).

## 2026-11-21 19:05 – Entscheidungen zur Critique
- Umfang: alle 5 Prioritätsprobleme und danach ein Feinschliff (polish). Reihenfolge: zuerst die Handy-Bedienung.
- Mehrarbeit: Der Balken bleibt bei 100 % stehen, die Prozentzahl zählt über 100 % weiter.
- Der freie Timer fällt ganz weg, Timer gibt es nur noch für Quests. Das ändert das freigegebene Konzept, docs/konzept.md und PRODUCT.md müssen bei der Umsetzung angepasst werden.
- Offen: Critique-Befunde nicht umgesetzt (adapt, harden/clarify, layout, typeset/quieter, onboard, polish); freien Timer entfernen inkl. Konzept-Anpassung; ungenutzte Variable --gold und Gold im App-Icon noch vorhanden; Änderungen an CLAUDE.md, firebase.json, PRODUCT.md, DESIGN.md, .impeccable/, neue Skills und skills-lock.json nicht committet; Live-Modus von impeccable nicht eingerichtet; Google-Login in PR-Vorschauen geht ohne Domain-Freigabe nicht (bewusst so entschieden).

## 2026-11-21 19:14 – Critique-Befunde umgesetzt (Übersicht, Handy, Wechsel, Fehler, freier Timer entfernt)
- Übersicht neu als Wochenansicht: Wochenkopf mit KW, Resttagen und Summe; Karten mit Ist/Soll als Zahlenanker, Prozent über 100 %, Stand gegen den Plan, nächster Meilenstein; sortiert nach Rückstand. Fr–So Einstieg zur Reflexion. Leerzustand mit Erklärung und offenem Formular. Dateien: Overview.tsx, lib/stats.ts, lib/time.ts.
- Handy: Navigation als Tab-Leiste unten, Touch-Ziele mindestens 44 px. Wechseln/Stopp mit Meldung „gespeichert · Rückgängig“ (neu: lib/notify.ts, lib/timerActions.ts, db.restoreTimer, Notices.tsx). Alle alert() ersetzt, verzögerter Ladezustand (Loading.tsx), Offline-Hinweis, SVG-Icons (Icon.tsx). Danger-Buttons haben im Dunkelmodus jetzt genug Kontrast. Doppelpunkt im Wochenlabel behoben. Shell.tsx, TimerBar.tsx, QuestDetail.tsx, Sessions.tsx, Reflection.tsx, Stats.tsx, PeriodNav.tsx, global.css.
- Freier Timer entfernt, wie von Jakob entschieden. Neue Sitzungen brauchen immer eine Quest, alte freie Sitzungen bleiben als „Ohne Quest“ bearbeitbar und sichtbar. docs/konzept.md, PRODUCT.md, DESIGN.md und .impeccable/design.json angepasst. Tests: tests/unit/stats.test.ts neu (16 grün), astro check und Build fehlerfrei, Detektor ohne Befund.
- Offen: Nicht committet und nicht deployt. Im echten Login nicht getestet, nur mit Beispieldaten auf einer temporären Vorschauseite (inzwischen gelöscht), nur Dunkelmodus. Löschen von Meilensteinen und Sitzungen nutzt weiter confirm(). Gold im App-Icon noch vorhanden. Erneute Critique steht aus. Änderungen an CLAUDE.md, firebase.json und .impeccable/, neue Skills und skills-lock.json nicht committet. Live-Modus von impeccable nicht eingerichtet. Google-Login in PR-Vorschauen geht ohne Domain-Freigabe nicht (bewusst so entschieden).

## 2026-11-21 19:42 – Neue Übersicht live
- Commit 25ae98b auf main gepusht. Run 44936921626 war in allen Schritten erfolgreich (Tests, Rules-Tests, Config-Prüfungen, Rules/Indexes, Hosting live).
- Im Commit: App-Code, Tests, docs/konzept.md, PRODUCT.md, DESIGN.md, .impeccable/design.json, CLAUDE.md, CHANGELOG.md. Nicht im Commit: firebase.json (reine Umformatierung, nicht von Claude), .impeccable/config.local.json und hook.cache.json, neue Skills/Agents-Ordner, skills-lock.json.
- Offen: Neue Übersicht im echten Login testen (Hell- und Dunkelmodus, Handy); Service Worker liefert eventuell noch die alte Version, dann einmal neu laden; Löschen nutzt weiter confirm(); Gold im App-Icon noch vorhanden; erneute Critique steht aus; Nicht-Commit-Dateien siehe oben; Live-Modus von impeccable nicht eingerichtet; Google-Login in PR-Vorschauen geht ohne Domain-Freigabe nicht (bewusst so entschieden).

## 2026-11-21 20:20 – Übersicht entschlackt, Cache-Problem der Tab-Leiste behoben
- Übersicht zeigt nur noch die Quest-Karten und „+ Neue Quest“. Entfernt wurden Wochenkopf (KW, Datum, Resttage, Summe, Prozent) und der Reflexions-Hinweis, wie von Jakob gewünscht. Dateien: Overview.tsx, global.css, DESIGN.md, docs/konzept.md.
- Ursache „Navigation oben statt unten“ auf Sitzungen/Auswertung/Reflexion: Firebase Hosting lieferte die HTML-Seiten mit max-age=3600 aus, das Handy nutzte noch die alten Seiten mit altem CSS. Der Code selbst war korrekt, live im 390-px-Rahmen gemessen. Fix: firebase.json setzt no-cache für HTML, public/sw.js hat jetzt die Cache-Version v2.
- Offen: Auf dem Handy einmal neu laden bzw. die PWA neu starten; Löschen nutzt weiter confirm(); Gold im App-Icon noch vorhanden; erneute Critique steht aus; .impeccable/config.local.json und hook.cache.json, neue Skills/Agents-Ordner und skills-lock.json nicht committet; Live-Modus von impeccable nicht eingerichtet; Google-Login in PR-Vorschauen geht ohne Domain-Freigabe nicht (bewusst so entschieden).

## 2026-11-23 09:40 – Timer pausierbar, Handy-Login vorbereitet
- Pause/Fortsetzen in Timer-Leiste, Quest-Karte und Quest-Detail. Pause speichert den Abschnitt als eigene Sitzung (ID t_<startedAt>), state/activeTimer bekommt pausedAt und priorMs. Warum: Auswertung und 8-h-Kappung bleiben unverändert korrekt, keine Pausenzeit in den Sitzungen. Dateien: lib/db.ts, lib/types.ts, lib/stats.ts (timerElapsed, withRunningTimer), lib/timerActions.ts, lib/hooks.ts, TimerBar.tsx, Overview.tsx, QuestDetail.tsx, Stats.tsx, Reflection.tsx, global.css, docs/konzept.md, public/sw.js (Cache v3), 3 neue Unit-Tests (19 grün).
- Handy-Login: Ursache ist authDomain questlog-85f26.firebaseapp.com ≠ App-Domain questlog-85f26.web.app; in der Home-Bildschirm-App (Redirect) blockiert Safari den Speicher der fremden Domain, das Ergebnis geht verloren. Der Anmelde-Screen holt jetzt getRedirectResult ab und zeigt den Fehlercode (Shell.tsx, lib/firebase.ts).
- Offen: authDomain auf questlog-85f26.web.app umstellen (.env und Secret FIREBASE_ENV), erst nachdem Jakob die Weiterleitungs-URI im OAuth-Client eingetragen hat; Änderungen nicht committet und nicht deployt; Pause im echten Login nicht getestet; Löschen nutzt weiter confirm(); Gold im App-Icon noch vorhanden; erneute Critique steht aus; .impeccable/config.local.json und hook.cache.json, neue Skills/Agents-Ordner und skills-lock.json nicht committet; Live-Modus von impeccable nicht eingerichtet; Google-Login in PR-Vorschauen geht ohne Domain-Freigabe nicht (bewusst so entschieden).

## 2026-11-23 09:45 – Pause-Funktion live, Todos angelegt
- Commit 1299591 auf main gepusht, Run 45140412888 erfolgreich (Hosting live).
- Todoist-Projekt „Questlog“: „Weiterleitungs-URI für Google-Login eintragen“ (heute) und „Handy-Login testen“ angelegt, mit Freigabe von Jakob.
- Offen: authDomain auf questlog-85f26.web.app umstellen (.env und Secret FIREBASE_ENV), erst nachdem Jakob die Weiterleitungs-URI eingetragen hat; Pause im echten Login nicht getestet; Löschen nutzt weiter confirm(); Gold im App-Icon noch vorhanden; erneute Critique steht aus; .impeccable/config.local.json und hook.cache.json, neue Skills/Agents-Ordner und skills-lock.json nicht committet; Live-Modus von impeccable nicht eingerichtet; Google-Login in PR-Vorschauen geht ohne Domain-Freigabe nicht (bewusst so entschieden).

## 2026-11-23 10:05 – Pause bleibt eine Sitzung
- Auf Jakobs Wunsch umgebaut: Pausieren beendet keine Sitzung mehr. state/activeTimer hat pausedAt und pauses: [{start, end}]; beim Stopp entsteht eine Sitzung mit ihren Pausen. Arbeitszeit = Ende − Start − Pausen, in Auswertung, Übersicht, Reflexion, Sitzungsliste und Quest-Detail (time.ts: pausedMsIn, workedMs, clampPauses; stats.ts: totalsByQuest zieht Pausen anteilig ab).
- 8-h-Kappung zählt nur Arbeitszeit (autoStopEnd mit Pausensumme). Pausen bleiben beim Bearbeiten einer Sitzung erhalten, soweit sie noch in Start–Ende liegen. Stopp während der Pause beendet die Sitzung zum Pausenbeginn.
- Dateien: lib/db.ts, lib/time.ts, lib/stats.ts, lib/types.ts, lib/hooks.ts, Sessions.tsx, QuestDetail.tsx, docs/konzept.md, public/sw.js (Cache v4), Tests (21 grün).
- Offen: authDomain auf questlog-85f26.web.app umstellen (.env und Secret FIREBASE_ENV), erst nachdem Jakob die Weiterleitungs-URI eingetragen hat; Pause im echten Login nicht getestet; Sitzungen, die mit Pausen länger als einen Tag vor Zeitraumbeginn starten, fehlen in der Abfrage (watchSessionsInRange holt ab from − 1 Tag); Löschen nutzt weiter confirm(); Gold im App-Icon noch vorhanden; erneute Critique steht aus; .impeccable/config.local.json und hook.cache.json, neue Skills/Agents-Ordner und skills-lock.json nicht committet; Live-Modus von impeccable nicht eingerichtet; Google-Login in PR-Vorschauen geht ohne Domain-Freigabe nicht (bewusst so entschieden).

## 2026-11-24 17:16 – Kalender-Sync: Vorschlag Akzeptanzkriterien & Datenmodell
- Vorschlag für Google-Kalender-Anbindung erstellt (Akzeptanzkriterien, Datenmodell, Token-Handling); noch kein Code geändert.
- Entscheidung vorgeschlagen: Event-ID wird vor dem API-Aufruf im Client erzeugt und an der Sitzung gespeichert, damit Wiederholungen und Stopps von zwei Geräten keine doppelten Termine erzeugen.
- Offen: Freigabe des Vorschlags; OAuth-Client-ID (Web) als PUBLIC_GOOGLE_OAUTH_CLIENT_ID in .env und GitHub-Secrets; Umsetzung Kalender-Sync. (Ältere offene Punkte aus früheren Einträgen nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-24 17:38 – Google-Kalender-Sync umgesetzt
- Neu: src/lib/gcal.ts (GIS-Token nur im Speicher, Kalender „Questlog“ anlegen, Sync von Sitzungen und Löschungen), src/lib/calendarEvent.ts (Event-IDs, Termininhalt), Seite /einstellungen (Settings.tsx) mit Schalter und „Jetzt übertragen“.
- db.ts/timerActions.ts/hooks.ts/Sessions.tsx: Sitzungen bekommen bei aktivem Sync calendar { eventId, synced:false }, Löschen/Rückgängig legen calendarDeletes/{eventId} an; der Sync läuft direkt im Klick-Handler (Stopp, Wechseln, Speichern, Löschen, Rückgängig). Die 8-h-Kappung markiert nur.
- Entscheidung: Löschungen vor dem Anlegen, damit nach „Rückgängig“ und erneutem Stopp (gleiche Event-ID) kein neuer Termin gelöscht wird. 409 → Termin per PUT aktualisieren bzw. wiederherstellen.
- konzept.md, Tests (Unit + Rules), sw.js (Cache v5 inkl. /einstellungen), .env.example, CI-Warnung bei fehlender PUBLIC_GOOGLE_OAUTH_CLIENT_ID.
- Offen: Ende-zu-Ende-Test mit echtem Google-Konto (Einschalten, Stopp, Bearbeiten, Löschen, Rückgängig); Verhalten des Google-Popups in der installierten iOS-PWA prüfen; Änderungen noch nicht committet. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-24 17:49 – CI: OAuth-Client-ID aus eigenem Secret
- Beide Workflows hängen das Secret PUBLIC_GOOGLE_OAUTH_CLIENT_ID an die aus FIREBASE_ENV erzeugte .env an.
- Die Prüfung bricht jetzt mit Fehler ab, wenn die ID fehlt (vorher nur Warnung), damit kein Live-Deploy ohne funktionierenden Kalender-Sync rausgeht.
- Offen: Ende-zu-Ende-Test mit echtem Google-Konto; Google-Popup in der installierten iOS-PWA prüfen; Änderungen noch nicht committet. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-24 17:52 – Kalender-Sync live
- Commit ad6cb39 auf main gepusht; Deploy-Workflow erfolgreich (Tests, Rules-Tests, Build, Rules/Indexes, Hosting). Das Secret PUBLIC_GOOGLE_OAUTH_CLIENT_ID kommt in der CI an.
- Nicht committet: fremde, nicht getrackte Ordner (.codex/, .github/agents|hooks|skills, skills-lock.json, .claude/…).
- Offen: Ende-zu-Ende-Test auf der Live-Seite; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-24 17:53 – .gitignore: lokale Agent-Tools ausgeschlossen
- .gitignore: .agents/, .codex/, .claude/skills/* (außer dem eigenen Skill umsetzungsstand), .claude/agents/impeccable-*, .github/agents/impeccable-*, .github/hooks/impeccable.json und .github/skills/impeccable/ werden ignoriert. Das sind lokal installierte Skills und Hooks (Firebase, Impeccable), die sich pro Rechner neu installieren lassen.
- .env geprüft: weiterhin ignoriert und nie committet; nur .env.example ist im Repo.
- skills-lock.json bewusst weder ignoriert noch committet: Entscheidung steht noch aus.
- Offen: Entscheidung zu skills-lock.json; Ende-zu-Ende-Test Kalender-Sync auf der Live-Seite; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-24 18:02 – skills-lock.json ins Repo
- skills-lock.json committet, damit die ignorierten Agent-Skills (Firebase, Impeccable) auf einem anderen Rechner oder nach neuem Klonen wiederhergestellt werden können. Die Datei enthält nur Quelle, Pfad und Hash je Skill, keine Geheimnisse.
- Offen: Ende-zu-Ende-Test Kalender-Sync auf der Live-Seite; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-24 18:10 – Kalender-Sync live bestätigt
- Ende-zu-Ende-Test auf der Live-Seite durch Jakob erfolgreich; keine Code-Änderung.
- Offen: Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 19:26 – Plan-Hinweis von den Quest-Karten entfernt
- Overview.tsx: Zeile „… hinter Plan / Im Plan / Soll erfüllt / Kein Wochen-Soll“ entfällt komplett; die Prozentzahl bleibt farbig (erfüllt/hinterher).
- stats.ts: ungenutztes behindMs samt Test entfernt; global.css: .meta.pace-done entfernt; sw.js Cache v6.
- konzept.md: „Stand gegen den Wochenplan“ gestrichen (Entscheidung 2026-11-26, Wunsch Jakob).
- Offen: Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 19:40 – Quest-Fenster, kein Wechseln, Unterschritte
- Overview.tsx: Klick auf eine Karte öffnet ein schlichtes Fenster (`<dialog>`) mit Ziel, Wochenstand inkl. „noch übrig“, Meilensteinen und Unterschritten (nur Anzeige). Start startet sofort und öffnet das Fenster; läuft die Quest, zeigt es die Uhr mit Pause/Stopp, sonst Start und „Bearbeiten“ (→ /quest).
- timerActions.ts, QuestDetail.tsx: Wechseln entfällt; solange ein Timer läuft oder pausiert ist, sind andere Start-Buttons gesperrt. Entscheidung: Wunsch Jakob, ein Wechsel nur bewusst per Stopp + Start.
- types.ts/db.ts/QuestDetail.tsx: Meilensteine haben `steps` (eine Ebene, alte Daten ohne Feld → leer), auf der Detailseite anlegbar, abhakbar, löschbar. global.css (Fenster, Unterschritte, Karte klickbar), sw.js Cache v7, konzept.md angepasst.
- Offen: Fenster und Unterschritte im Browser noch nicht getestet (lokal nur mit echtem Google-Login möglich); Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 19:45 – Quest-Fenster live
- Commit c371da0 auf main gepusht; Deploy-Workflow erfolgreich.
- Offen: Quest-Fenster, gesperrtes Wechseln und Unterschritte auf der Live-Seite testen; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 20:05 – Quest-Seite statt Fenster, Karten ohne Meilensteine
- Neu: QuestFocus.tsx unter /quest – ablenkungsfreie Seite (Shell mit `focus`: ohne Kopfzeile und Timer-Leiste) mit Ziel, Wochenstand, Meilensteinen/Unterschritten und laufender Uhr inkl. Notiz, Pause, Stopp; sonst Start und „Bearbeiten“.
- Bearbeiten zieht nach /bearbeiten (QuestDetail.tsx → QuestEdit.tsx). Overview.tsx: Dialog entfernt, Karte öffnet /quest, Start öffnet /quest?…&start=1 und startet dort (damit der Seitenwechsel den Schreibvorgang nicht abbricht); Meilenstein-Zeile auf den Karten entfällt.
- global.css, sw.js (Cache v8, /bearbeiten im Shell-Cache), konzept.md angepasst.
- Offen: Quest-Seite, gesperrtes Wechseln und Unterschritte auf der Live-Seite testen; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 20:10 – Quest-Seite live
- Commit cce2d6a auf main gepusht; Deploy-Workflow erfolgreich.
- Offen: Quest-Seite, gesperrtes Wechseln und Unterschritte auf der Live-Seite testen; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 20:25 – Schritte nummeriert und sortierbar
- QuestEdit.tsx: Unterschritte heißen „Schritte“, sind nummeriert (1., 2., …) und per Pfeil hoch/runter sortierbar; Meilensteine bleiben ohne Nummer (unabhängig voneinander, jetzt `<ul>`).
- QuestFocus.tsx: Schritte zeigen ihre Nummer im Kreis (erledigt: Häkchen); eine Linie verbindet sie mit dem Meilenstein (global.css). sw.js Cache v9, konzept.md angepasst.
- Offen: Quest-Seite, gesperrtes Wechseln und Schritte auf der Live-Seite testen; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 20:30 – Nummerierte Schritte live
- Commit 31c3307 auf main gepusht; Deploy-Workflow erfolgreich.
- Offen: Quest-Seite, gesperrtes Wechseln und Schritte auf der Live-Seite testen; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 21:00 – Quest-Seite: Fortschrittsbalken, abhaken, Schritte als Reihe
- QuestFocus.tsx: Fortschrittsbalken unter dem Wochenstand; Meilensteine (fett) und Schritte per Klick abhakbar (auch bei laufendem Timer), neue Komponente Tick.
- global.css: Schritte ab 720 px Breite horizontal als Reihe mit Verbindungslinien, mobil weiter untereinander. Layout mit statischer Testseite geprüft. sw.js Cache v10, konzept.md angepasst.
- Offen: Quest-Seite (Abhaken, Fortschritt, mobil) und gesperrtes Wechseln auf der Live-Seite testen; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 21:05 – Quest-Seite mit Abhaken live
- Commit f7edce7 auf main gepusht; Deploy-Workflow erfolgreich.
- Offen: Quest-Seite (Abhaken, Fortschritt, mobil) und gesperrtes Wechseln auf der Live-Seite testen; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 21:16 – Schritte von unten nach oben, keine horizontale Reihe
- QuestFocus.tsx, QuestEdit.tsx: Schritte werden umgekehrt angezeigt (`<ol reversed>`): Schritt 1 ganz unten, der Meilenstein ganz oben. Gespeicherte Reihenfolge bleibt unverändert; die Pfeile auf der Bearbeiten-Seite wirken optisch (oben = höhere Nummer), „+ Schritt“ steht jetzt über den Schritten.
- global.css: horizontale Desktop-Reihe wieder entfernt (Wunsch Jakob). sw.js Cache v11, konzept.md angepasst.
- Offen: Quest-Seite (Abhaken, Fortschritt, Reihenfolge, mobil) und gesperrtes Wechseln auf der Live-Seite testen; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 21:20 – Schritte von unten nach oben live
- Commit c54486d auf main gepusht; Deploy-Workflow erfolgreich.
- Offen: Quest-Seite (Abhaken, Fortschritt, Reihenfolge, mobil) und gesperrtes Wechseln auf der Live-Seite testen; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 22:47 – Schritt-Linie zeigt Fortschritt
- QuestFocus.tsx, global.css: Die Linie neben den Schritten füllt sich von unten anteilig zu den erledigten Schritten (CSS-Variable `--done`, per `@property` sanft animiert). Mit statischer Testseite geprüft.
- sw.js Cache v12, konzept.md ergänzt.
- Offen: Quest-Seite (Abhaken, Fortschritt, Reihenfolge, mobil) und gesperrtes Wechseln auf der Live-Seite testen; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-26 22:52 – Schritt-Linie live
- Commit 9e6ba73 auf main gepusht; Deploy-Workflow erfolgreich.
- Offen: Quest-Seite (Abhaken, Fortschritt, Reihenfolge, mobil) und gesperrtes Wechseln auf der Live-Seite testen; Google-Popup in der installierten iOS-PWA prüfen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-30 10:47 – authDomain auf questlog-85f26.web.app
- Lokale .env: PUBLIC_FIREBASE_AUTH_DOMAIN=questlog-85f26.web.app; GitHub-Secret FIREBASE_ENV mit den sechs PUBLIC_FIREBASE_*-Zeilen neu gesetzt (ohne OAuth-Client-ID, die hat ihr eigenes Secret).
- Warum: Auth-Handler liegt damit auf derselben Origin wie die App; Safari/iOS-PWA blockieren sonst den Login per Redirect (Third-Party-Storage). Weiterleitungs-URI .../__/auth/handler ist im OAuth-Client eingetragen (Jakob, 30.11.).
- Workflow „Deploy (live)“ für 9e6ba73 neu gestartet, erfolgreich; Live-Bundle enthält nur noch web.app. Code unverändert: firebase.json hat keine Rewrites, sw.js lässt /__/ durch.
- Offen: Login am Mac (Browser) und in der installierten iOS-PWA testen (vorher App einmal neu laden, damit der neue Build greift); Quest-Seite (Abhaken, Fortschritt, Reihenfolge, mobil) und gesperrtes Wechseln auf der Live-Seite testen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-30 10:52 – Kein Doppeltipp-Zoom auf dem Handy
- global.css: `html { touch-action: manipulation; }` – Doppeltipp auf Meilensteine/Schritte zoomt nicht mehr. Global statt nur an den Häkchen, damit schnelles Tippen nirgends zoomt; Pinch-Zoom bleibt bewusst erhalten (Barrierefreiheit, kein `user-scalable=no`).
- sw.js Cache v13. Build lokal geprüft, noch nicht deployt.
- Offen: Doppeltipp auf dem iPhone (installierte App) nach dem Deploy testen; Quest-Seite (Abhaken, Fortschritt, Reihenfolge, mobil) und gesperrtes Wechseln auf der Live-Seite testen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-30 10:53 – Doppeltipp-Zoom-Sperre live
- Commit d2a519a auf main gepusht (inkl. der bisher nicht committeten CHANGELOG-Einträge); Deploy-Workflow erfolgreich, live sw.js meldet Cache v13.
- Offen: Doppeltipp auf dem iPhone (installierte App) testen; Quest-Seite (Abhaken, Fortschritt, Reihenfolge, mobil) und gesperrtes Wechseln auf der Live-Seite testen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-30 11:10 – Dunkles Design ohne Rahmen (Spotify-artig)
- global.css komplett umgestellt: immer dunkel, keine Borders/Trennlinien mehr, Tiefe nur über Flächenstufen (#000 → #121212 → #1c1c1c → #2a2a2a → #363636), Pillen-Buttons, kräftiges Grün #1fd36a als einzige Akzentfarbe, laufende Quest als grün getönte Fläche, grüner „läuft“-Punkt. Stopp bleibt rot (Red-Means-Stop-Regel).
- Overview.tsx: Start auf Karten als grüne Hauptaktion; QuestFocus.tsx/Icon.tsx: gezeichneter Haken statt „✓“; Quest-Seite mobil: Notiz eigene Zeile, Pause/Stopp nebeneinander.
- App-Icon (icon.svg + PNGs) dunkel neu gerendert; Layout.astro/Manifest: theme-color #000, iOS-Statusleiste „black“. sw.js Cache v14.
- DESIGN.md + .impeccable/design.json neu geschrieben (Wunsch Jakob: komplett neu). Unabhängige Design-Prüfung: 6 Korrekturen umgesetzt, Verdikt „ship“.
- Offen: Design live auf iPhone (App ggf. neu zum Home-Bildschirm hinzufügen, damit das neue Icon erscheint) und Mac prüfen, besonders Bearbeiten-Seite, Sitzungen, Einstellungen, Login; Doppeltipp auf dem iPhone testen; Quest-Seite (Abhaken, Fortschritt, Reihenfolge, mobil) und gesperrtes Wechseln testen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-30 11:12 – Dunkles Design live
- Commit 5bc5a6e auf main gepusht; Deploy-Workflow erfolgreich, live sw.js meldet Cache v14.
- Offen: Design live auf iPhone (App ggf. neu zum Home-Bildschirm hinzufügen, damit das neue Icon erscheint) und Mac prüfen, besonders Bearbeiten-Seite, Sitzungen, Einstellungen, Login; Doppeltipp auf dem iPhone testen; Quest-Seite (Abhaken, Fortschritt, Reihenfolge, mobil) und gesperrtes Wechseln testen. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-30 11:17 – Impeccable aktualisiert
- Design-Werkzeug Impeccable per `npx impeccable update --yes --project` aktualisiert (Engine v0.1.32, Hooks neu installiert). Betrifft nur lokale, gitignorte Dateien (.claude/skills, .claude/settings.local.json, .codex, .github/hooks).
- Offen: Design live auf iPhone (App ggf. neu zum Home-Bildschirm hinzufügen, damit das neue Icon erscheint) und Mac prüfen, besonders Bearbeiten-Seite, Sitzungen, Einstellungen, Login; Doppeltipp auf dem iPhone testen; Quest-Seite (Abhaken, Fortschritt, Reihenfolge, mobil) und gesperrtes Wechseln testen; optional /impeccable doctor (DESIGN.md kürzen, Sidecar auffrischen). (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-11-30 13:05 – Live-Tests bestätigt
- Jakob hat auf iPhone (installierte App) und Mac getestet, alles in Ordnung: neues dunkles Design auf allen Seiten inkl. Icon, kein Doppeltipp-Zoom, Quest-Seite (Abhaken, Fortschritt, Reihenfolge, mobil), gesperrtes Wechseln bei laufendem/pausiertem Timer. Damit ist auch der Login per Redirect in der iOS-PWA bestätigt.
- Offen: optional /impeccable doctor (DESIGN.md kürzen, Sidecar .impeccable/design.json auffrischen). (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-12-11 16:10 – Todoist-Aufgaben pro Quest (PHP-Proxy)
- Neuer PHP-Proxy `proxy/` für All-Inkl (lib.php, public/index.php, .htaccess, config.example.php, README, tests/run.php): prüft das Firebase-ID-Token selbst (RS256 gegen Google-Zertifikate, aud/iss/exp, nur erlaubte uid), CORS nur für Questlog-Origins, holt offene Aufgaben über Todoist API v1 und gruppiert nach `quest-`-Labels. Reines PHP ohne Composer, damit es ohne Build auf dem Shared Hosting läuft; Token liegt außerhalb des Document Root.
- Frontend: `src/lib/todoist.ts` (neu), Label-Feld auf der Bearbeiten-Seite (QuestEdit.tsx), Abschnitt „Aufgaben“ auf der Quest-Seite (QuestFocus.tsx, lädt beim Öffnen und bei Rückkehr zur Seite), Styles, sw.js Cache v15. Bestehendes Feld `todoistLabel` wird genutzt, Rules unverändert.
- `PUBLIC_TODOIST_PROXY_URL` kommt in den Workflows aus der Repo-Variable `TODOIST_PROXY_URL` (kein Secret); leer = Abschnitt aus. CLAUDE.md und konzept.md angepasst (alte Regel „Todoist später über Cloud Functions“ ersetzt).
- Offen: Proxy bei All-Inkl einrichten (Subdomain mit SSL, Upload, config.php mit Todoist-Token und uid), Repo-Variable `TODOIST_PROXY_URL` setzen, danach auf iPhone und Mac testen. optional /impeccable doctor. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-12-11 22:17 – Todoist-Proxy eingerichtet, PR gemergt
- Proxy läuft unter https://todoist.quotespace.de/ (All-Inkl, Zielordner /todoist-proxy/public/, PHP 8.5); Repo-Variable TODOIST_PROXY_URL gesetzt (Jakob).
- proxy/lib.php: curl_close entfernt (ab PHP 8.5 veraltet, sonst Warnung in der JSON-Antwort möglich).
- Offen: Todoist-Aufgaben live auf iPhone und Mac prüfen (Label bei einer Quest eintragen); optional /impeccable doctor. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-12-13 20:05 – Todoist: eigene Reihenfolge und erledigte Aufgaben in der Reflexion
- Bearbeiten-Seite: neuer Abschnitt „Todoist-Aufgaben“ mit Pfeilen zum Umsortieren; gespeichert als `quests/{id}.todoistOrder` (Task-IDs). Quest-Seite zeigt diese Reihenfolge, neue Aufgaben dahinter nach Fälligkeit. Sortieren bewusst auf der Bearbeiten-Seite, weil die Quest-Seite laut Konzept nur Abhaken erlaubt.
- Wochenreflexion: pro Quest die in der KW in Todoist abgehakten Aufgaben (Wochentag + Link); Quests mit erledigten Aufgaben erscheinen auch, wenn sie nicht aktiv sind.
- Proxy: `?completed=1&since=&until=` (Todoist API v1 /tasks/completed/by_completion_date, max. 92 Tage), ql_group_tasks mit Modus „erledigt“, Tests erweitert. Frontend: todoist.ts (applyOrder, moveTask, useTodoist, fetchCompletedTasks), TaskStatus.tsx neu, sw.js v16; konzept.md, PRODUCT.md, proxy/README.md angepasst.
- Offen: neue lib.php und public/index.php auf All-Inkl hochladen (vor dem Merge); danach Sortieren und Reflexion live auf iPhone und Mac testen, inkl. wiederkehrender Aufgaben in der Reflexion; optional /impeccable doctor. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-12-13 20:40 – Todoist-Aufgaben nach Projekt gruppiert
- Zuordnung bleibt per Label (Jakob, 2026-12-13); innerhalb einer Quest werden die Aufgaben nach ihrem Todoist-Projekt gruppiert, Überschrift nur bei mehr als einem Projekt. Gilt für Quest-Seite, Bearbeiten-Seite (Pfeile verschieben nur innerhalb des Projekts) und Reflexion.
- Proxy liefert `projectId` und `project` (Namen über GET /api/v1/projects); todoist.ts: groupByProject, canMove, moveTask projektbezogen; TaskStatus.tsx: ProjectGroups; Styles; konzept.md, proxy/README.md.
- Offen: neue lib.php und public/index.php auf All-Inkl hochladen, dann PR 2 mergen; danach Sortieren, Projektgruppen und Reflexion live auf iPhone und Mac testen, inkl. wiederkehrender Aufgaben in der Reflexion; optional /impeccable doctor. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-12-13 20:47 – Reflexion: Sitzungen mit erledigten Aufgaben, frühere Reflexionen
- Reflection.tsx: pro Quest die Sitzungen der Woche (inkl. laufendem Timer), darunter die in der Sitzung abgehakten Todoist-Aufgaben; übrige erledigte Aufgaben als „Außerhalb der Sitzungen erledigt“. Aufklappbar „Frühere Reflexionen (n)“, neueste zuerst. Quests mit Zeit in der Woche erscheinen jetzt auch, wenn sie nicht aktiv sind.
- Neu src/lib/reflection.ts (sessionsWithTasks, pastReflections, weekLabel) + tests/unit/reflection.test.ts; db.ts: watchAllReflections statt watchReflections (alle Reflexionen einmal laden, kein neuer Index nötig); Styles; konzept.md. In PR 2, kein Proxy-Update nötig.
- Offen: neue lib.php und public/index.php auf All-Inkl hochladen, dann PR 2 mergen; danach Sortieren, Projektgruppen, Reflexion (Sitzungen, Rückblick, erledigte Aufgaben inkl. wiederkehrender) live auf iPhone und Mac testen; optional /impeccable doctor. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-12-13 22:06 – Todoist-Aufgaben direkt auf der Quest-Seite sortieren
- Jakob hat das Sortieren auf der Quest-Seite erwartet (bisher nur Bearbeiten-Seite). Jetzt „Sortieren“ neben „Aufgaben“, blendet Pfeile ein, „Fertig“ blendet sie wieder aus; die Seite bleibt sonst ablenkungsfrei.
- Neu TaskOrderList.tsx (gemeinsam für Quest- und Bearbeiten-Seite), QuestFocus.tsx, QuestEdit.tsx, Styles (.link-button, .section-head), sw.js v17, konzept.md.
- Offen: nach dem Merge Sortieren, Projektgruppen und Reflexion (Sitzungen, Rückblick, erledigte Aufgaben inkl. wiederkehrender) live auf iPhone und Mac testen; optional /impeccable doctor. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-12-13 22:12 – Todoist-Sortierung per Drag and Drop auf der Bearbeiten-Seite, erledigte dort sichtbar
- Jakob: Sortieren doch nur auf der Bearbeiten-Seite (Quest-Seite-Variante aus dem vorigen Eintrag wieder entfernt, nie live), dafür per Drag and Drop; erledigte Todos sollen dort auch erscheinen.
- TaskOrderList.tsx: Griff (Icon „grip“) mit Pointer Events, Fenster-Listener statt Pointer-Capture (Zeile wandert beim Ziehen durchs DOM), touch-action none für iPhone; Tastatur: Pfeiltasten am Griff. Nur innerhalb des Projekts (reorderTask). Erledigte der letzten 30 Tage durchgestrichen mit Datum, nicht verschiebbar. Projektgruppen jetzt alphabetisch, damit sie beim Ziehen nicht springen.
- Mit Playwright (Maus und iPhone-Touch) an einer temporären Testseite geprüft. Dateien: TaskOrderList.tsx, QuestEdit.tsx, Icon.tsx, todoist.ts (+Tests), global.css, konzept.md, sw.js v17.
- Offen: nach dem Merge Drag and Drop auf iPhone und Mac testen, dazu Projektgruppen und Reflexion (Sitzungen, Rückblick, erledigte inkl. wiederkehrender); optional /impeccable doctor. (Ältere offene Punkte nicht geprüft, da CHANGELOG nicht gelesen wird.)

## 2026-12-13 22:21 – Todoist-Sortierung wie in Todoist
- Drag and Drop neu: Aufgabe wird angehoben und schwebt frei, alter Platz bleibt als Lücke, grüne Einfügelinie zeigt die Ziel-Lücke (Jakob: vorheriges Tauschen wirkte unnatürlich).
- Dateien: src/components/TaskOrderList.tsx, src/lib/todoist.ts (placeTask statt reorderTask), src/styles/global.css, tests/unit/todoist.test.ts, docs/konzept.md, public/sw.js (Cache v18).
- Maus: ganze Zeile ziehbar (5 px Schwelle), Touch: am Griff; Klick auf den Link nach dem Ziehen wird unterdrückt.
Offen:
- Live-Test der Todoist-Anzeige, Sortierung und Reflexion durch Jakob.
