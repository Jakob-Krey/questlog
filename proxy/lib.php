<?php
// Questlog-Todoist-Proxy: reine Funktionen (ohne Ein-/Ausgabe), damit sie testbar sind.
// Liegt AUSSERHALB des Web-Ordners; nur public/index.php bindet sie ein.

declare(strict_types=1);

const QL_CERTS_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
const QL_TODOIST_TASKS_URL = 'https://api.todoist.com/api/v1/tasks';
const QL_TODOIST_PROJECTS_URL = 'https://api.todoist.com/api/v1/projects';
const QL_TODOIST_COMPLETED_URL = 'https://api.todoist.com/api/v1/tasks/completed/by_completion_date';
/** Längster erlaubter Zeitraum für erledigte Aufgaben (Todoist erlaubt bis 3 Monate). */
const QL_COMPLETED_MAX_RANGE = 92 * 86400;
const QL_LABEL_PREFIX = 'quest-';

function ql_b64url_decode(string $s): string|false
{
    $s = strtr($s, '-_', '+/');
    $pad = strlen($s) % 4;
    if ($pad) {
        $s .= str_repeat('=', 4 - $pad);
    }
    return base64_decode($s, true);
}

/**
 * Prüft ein Firebase-ID-Token (RS256) gegen die öffentlichen Google-Zertifikate.
 * Gibt die uid (sub) zurück oder wirft eine Exception mit kurzem Grund.
 *
 * @param array<string,string> $certs kid => PEM-Zertifikat
 */
function ql_verify_firebase_token(string $jwt, array $certs, string $projectId, int $now, int $leeway = 60): string
{
    $parts = explode('.', $jwt);
    if (count($parts) !== 3) {
        throw new RuntimeException('malformed');
    }
    [$h64, $p64, $s64] = $parts;
    $header = json_decode((string) ql_b64url_decode($h64), true);
    $payload = json_decode((string) ql_b64url_decode($p64), true);
    $sig = ql_b64url_decode($s64);
    if (!is_array($header) || !is_array($payload) || $sig === false) {
        throw new RuntimeException('malformed');
    }
    if (($header['alg'] ?? '') !== 'RS256') {
        throw new RuntimeException('alg');
    }
    $kid = $header['kid'] ?? '';
    if (!is_string($kid) || !isset($certs[$kid])) {
        throw new RuntimeException('kid');
    }
    $key = openssl_pkey_get_public($certs[$kid]);
    if ($key === false || openssl_verify("$h64.$p64", $sig, $key, OPENSSL_ALGO_SHA256) !== 1) {
        throw new RuntimeException('signature');
    }
    if (($payload['aud'] ?? null) !== $projectId) {
        throw new RuntimeException('aud');
    }
    if (($payload['iss'] ?? null) !== 'https://securetoken.google.com/' . $projectId) {
        throw new RuntimeException('iss');
    }
    if (!is_int($payload['exp'] ?? null) || $payload['exp'] + $leeway < $now) {
        throw new RuntimeException('expired');
    }
    if (!is_int($payload['iat'] ?? null) || $payload['iat'] - $leeway > $now) {
        throw new RuntimeException('iat');
    }
    if (isset($payload['auth_time']) && (!is_int($payload['auth_time']) || $payload['auth_time'] - $leeway > $now)) {
        throw new RuntimeException('auth_time');
    }
    $sub = $payload['sub'] ?? '';
    if (!is_string($sub) || $sub === '') {
        throw new RuntimeException('sub');
    }
    return $sub;
}

/**
 * Gruppiert Todoist-Aufgaben nach Labels mit Präfix „quest-“ (Labels in Kleinschreibung).
 * Eine Aufgabe mit zwei Quest-Labels erscheint bei beiden.
 * Offen (Standard): nur offene Aufgaben, Reihenfolge nach Fälligkeit, ohne Datum zuletzt.
 * Erledigt ($completed): nur erledigte Aufgaben mit completedAt, Reihenfolge nach Erledigungszeit.
 *
 * Jede Aufgabe trägt projectId und project (Projektname aus $projects, leer wenn unbekannt).
 *
 * @param list<array<string,mixed>> $tasks Aufgaben wie von GET /api/v1/tasks bzw. /tasks/completed/…
 * @param array<string,string> $projects Projekt-ID => Name
 * @return array<string, list<array<string,mixed>>>
 */
function ql_group_tasks(array $tasks, bool $completed = false, array $projects = []): array
{
    $groups = [];
    foreach ($tasks as $t) {
        $done = !empty($t['checked']) || !empty($t['completed_at']);
        if (!empty($t['is_deleted']) || $done !== $completed) {
            continue;
        }
        $id = (string) ($t['id'] ?? '');
        if ($id === '') {
            continue;
        }
        $due = is_array($t['due'] ?? null) ? $t['due'] : null;
        $item = [
            'id' => $id,
            'content' => (string) ($t['content'] ?? ''),
            'priority' => (int) ($t['priority'] ?? 1),
            'due' => $due ? [
                'date' => (string) ($due['date'] ?? ''),
                'string' => (string) ($due['string'] ?? ''),
                'isRecurring' => (bool) ($due['is_recurring'] ?? false),
            ] : null,
            'url' => 'https://app.todoist.com/app/task/' . rawurlencode($id),
            'projectId' => (string) ($t['project_id'] ?? ''),
            'project' => $projects[(string) ($t['project_id'] ?? '')] ?? '',
            '_order' => (int) ($t['child_order'] ?? 0),
        ];
        if ($completed) {
            $item['completedAt'] = (string) ($t['completed_at'] ?? '');
        }
        $seen = [];
        foreach ((array) ($t['labels'] ?? []) as $label) {
            $l = trim((string) $label);
            $l = function_exists('mb_strtolower') ? mb_strtolower($l) : strtolower($l);
            if (!str_starts_with($l, QL_LABEL_PREFIX) || $l === QL_LABEL_PREFIX || isset($seen[$l])) {
                continue;
            }
            $seen[$l] = true;
            $groups[$l][] = $item;
        }
    }
    foreach ($groups as &$list) {
        usort($list, function (array $a, array $b) use ($completed): int {
            if ($completed) {
                return strcmp($a['completedAt'], $b['completedAt']);
            }
            $da = $a['due']['date'] ?? null;
            $db = $b['due']['date'] ?? null;
            if ($da !== $db) {
                if ($da === null) return 1;
                if ($db === null) return -1;
                return strcmp($da, $db);
            }
            return $a['_order'] <=> $b['_order'];
        });
        foreach ($list as &$item) {
            unset($item['_order']);
        }
        unset($item);
    }
    unset($list);
    ksort($groups);
    return $groups;
}

/** true, wenn der Origin exakt erlaubt ist oder auf ein Muster mit * passt (z. B. https://questlog-85f26--*.web.app). */
function ql_origin_allowed(string $origin, array $allowed): bool
{
    foreach ($allowed as $pattern) {
        if (!str_contains($pattern, '*')) {
            if ($origin === $pattern) return true;
            continue;
        }
        $re = '#^' . str_replace('\*', '[a-z0-9-]+', preg_quote($pattern, '#')) . '$#';
        if (preg_match($re, $origin) === 1) return true;
    }
    return false;
}

/* ---------- Netzwerk (nicht in den Tests) ---------- */

/** @return array{0:int,1:string,2:array<string,string>} Status, Body, Header (klein) */
function ql_http_get(string $url, array $headers = []): array
{
    $respHeaders = [];
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_HEADERFUNCTION => function ($ch, string $line) use (&$respHeaders): int {
            $p = strpos($line, ':');
            if ($p !== false) {
                $respHeaders[strtolower(trim(substr($line, 0, $p)))] = trim(substr($line, $p + 1));
            }
            return strlen($line);
        },
    ]);
    $body = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    if ($body === false) {
        throw new RuntimeException('network');
    }
    return [$status, (string) $body, $respHeaders];
}

/** Google-Zertifikate laden, in $cacheDir zwischenspeichern (Laufzeit laut Cache-Control). */
function ql_google_certs(string $cacheDir, int $now): array
{
    $file = rtrim($cacheDir, '/') . '/securetoken-certs.json';
    if (is_file($file)) {
        $cached = json_decode((string) file_get_contents($file), true);
        if (is_array($cached) && ($cached['expires'] ?? 0) > $now && is_array($cached['certs'] ?? null)) {
            return $cached['certs'];
        }
    }
    [$status, $body, $headers] = ql_http_get(QL_CERTS_URL);
    $certs = json_decode($body, true);
    if ($status !== 200 || !is_array($certs)) {
        throw new RuntimeException('certs');
    }
    $maxAge = 3600;
    if (preg_match('/max-age=(\d+)/', $headers['cache-control'] ?? '', $m)) {
        $maxAge = (int) $m[1];
    }
    if (!is_dir($cacheDir)) {
        @mkdir($cacheDir, 0700, true);
    }
    @file_put_contents($file, json_encode(['expires' => $now + $maxAge, 'certs' => $certs]), LOCK_EX);
    return $certs;
}

/**
 * Zeitraum für erledigte Aufgaben aus den Query-Parametern since/until (ISO 8601, z. B. 2026-12-07T00:00:00Z).
 * Gibt [since, until] als UTC-Zeitstempel zurück oder wirft bei ungültigem oder zu langem Zeitraum.
 *
 * @return array{0:int,1:int}
 */
function ql_parse_range(string $since, string $until): array
{
    $re = '/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/';
    if (!preg_match($re, $since) || !preg_match($re, $until)) {
        throw new RuntimeException('range');
    }
    $s = strtotime($since);
    $u = strtotime($until);
    if ($s === false || $u === false || $u <= $s || $u - $s > QL_COMPLETED_MAX_RANGE) {
        throw new RuntimeException('range');
    }
    return [$s, $u];
}

/** Projektnamen (ID => Name) aller aktiven Projekte. */
function ql_todoist_projects(string $token): array
{
    $map = [];
    foreach (ql_todoist_paged(QL_TODOIST_PROJECTS_URL . '?limit=200', 'results', $token) as $p) {
        if (isset($p['id'], $p['name'])) {
            $map[(string) $p['id']] = (string) $p['name'];
        }
    }
    return $map;
}

/** Alle offenen Aufgaben (paginiert) über die Todoist API v1. */
function ql_todoist_tasks(string $token): array
{
    return ql_todoist_paged(QL_TODOIST_TASKS_URL . '?limit=200', 'results', $token);
}

/** Erledigte Aufgaben im Zeitraum (nach Erledigungszeit) über die Todoist API v1. */
function ql_todoist_completed(string $token, int $since, int $until): array
{
    $url = QL_TODOIST_COMPLETED_URL . '?limit=200'
        . '&since=' . rawurlencode(gmdate('Y-m-d\TH:i:s\Z', $since))
        . '&until=' . rawurlencode(gmdate('Y-m-d\TH:i:s\Z', $until));
    return ql_todoist_paged($url, 'items', $token);
}

/** Folgt next_cursor, bis alle Seiten geholt sind. */
function ql_todoist_paged(string $baseUrl, string $key, string $token): array
{
    $all = [];
    $cursor = null;
    for ($page = 0; $page < 50; $page++) {
        $url = $baseUrl . ($cursor ? '&cursor=' . rawurlencode($cursor) : '');
        [$status, $body] = ql_http_get($url, ['Authorization: Bearer ' . $token]);
        $data = json_decode($body, true);
        if ($status !== 200 || !is_array($data)) {
            throw new RuntimeException('todoist ' . $status);
        }
        foreach ((array) ($data[$key] ?? []) as $t) {
            $all[] = $t;
        }
        $cursor = $data['next_cursor'] ?? null;
        if (!$cursor) {
            break;
        }
    }
    return $all;
}
