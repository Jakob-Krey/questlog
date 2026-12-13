# Todoist-Proxy (All-Inkl)

Kleines PHP-Skript, das die offenen Todoist-Aufgaben mit `quest-`-Labels für Questlog
abholt. Der Todoist-Token bleibt auf dem Server, Questlog sieht ihn nie.

## Aufbau auf dem Server

```
todoist-proxy/            ← NICHT über eine URL erreichbar
├─ config.php             ← Token, uid, erlaubte Origins (aus config.example.php)
├─ lib.php
├─ cache/                 ← legt das Skript selbst an (Google-Schlüssel)
└─ public/                ← Document Root der Subdomain
   ├─ index.php
   └─ .htaccess
```

Die Subdomain zeigt nur auf `public/`. Alles eine Ebene darüber (Config mit Token, lib.php,
Cache) liefert der Webserver nie aus; index.php liest es direkt von der Platte.

## Einrichtung

1. **Todoist-Token**: Todoist → Einstellungen → Integrationen → Entwickler → API-Token kopieren.
2. **Firebase-uid**: Firebase-Konsole → Authentication → Nutzer → Spalte „Nutzer-UID“.
3. **Subdomain** in KAS anlegen (z. B. `todoist.deinedomain.de`), Ziel: Ordner
   `todoist-proxy/public/`, SSL (Let's Encrypt) aktivieren, PHP 8.1 oder neuer.
4. Per FTP hochladen: `lib.php`, `public/index.php`, `public/.htaccess` in die Struktur oben.
5. `config.example.php` als `todoist-proxy/config.php` hochladen und ausfüllen.
6. Test im Browser: `https://todoist.deinedomain.de/` muss `{"error":"unauthenticated"}` zeigen.
   Kommt stattdessen der Quelltext oder die Config, ist PHP/Document Root falsch eingestellt.
7. In GitHub unter Settings → Secrets and variables → Actions → **Variables** die Variable
   `TODOIST_PROXY_URL` = `https://todoist.deinedomain.de/` anlegen, dann neu deployen.

## Antwort

`GET /` mit `Authorization: Bearer <Firebase-ID-Token>`:

```json
{ "labels": { "quest-studium": [ { "id": "123", "content": "…", "priority": 1,
  "due": { "date": "2026-12-12", "string": "morgen", "isRecurring": false },
  "url": "https://app.todoist.com/app/task/123",
  "projectId": "6X…", "project": "Studium" } ] }, "fetchedAt": 1765465200 }
```

Fehler: 401 (kein/ungültiges Token), 403 (fremde uid oder Origin), 502 (Todoist/Google nicht erreichbar).

Erledigte Aufgaben (Wochenreflexion): `GET /?completed=1&since=<ISO>&until=<ISO>` (höchstens 92 Tage),
gleiche Form, jede Aufgabe zusätzlich mit `completedAt`, sortiert nach Erledigungszeit. 400 bei ungültigem Zeitraum.

## Tests

`php proxy/tests/run.php` (Token-Prüfung, Gruppierung, CORS und ein Durchlauf über den PHP-Server).
