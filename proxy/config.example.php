<?php
// Vorlage: als config.php NEBEN den Ordner public/ legen (nicht hinein!) und ausfüllen.
// Diese Datei ist über keine URL erreichbar, nur index.php liest sie.
return [
    // Todoist → Einstellungen → Integrationen → Entwickler → API-Token
    'todoist_token' => 'HIER_TODOIST_TOKEN',

    // Deine Firebase-uid (Firebase-Konsole → Authentication → Nutzer → Nutzer-UID)
    'allowed_uid' => 'HIER_DEINE_UID',

    'firebase_project_id' => 'questlog-85f26',

    // Nur diese Seiten dürfen den Proxy im Browser aufrufen.
    // PR-Vorschauen erlauben: 'https://questlog-85f26--*.web.app' ergänzen.
    'allowed_origins' => [
        'https://questlog-85f26.web.app',
        'https://questlog-85f26.firebaseapp.com',
    ],

    // Zwischenspeicher für die öffentlichen Google-Schlüssel (muss beschreibbar sein).
    'cache_dir' => __DIR__ . '/cache',
];
