<?php
// Questlog-Todoist-Proxy (Einstiegspunkt im Web-Ordner).
// Liefert offene Todoist-Aufgaben mit „quest-“-Labels, gruppiert nach Label, als JSON.
// Token und Einstellungen liegen in ../config.php, also außerhalb des Web-Ordners.

declare(strict_types=1);

require dirname(__DIR__) . '/lib.php';
$config = require dirname(__DIR__) . '/config.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Vary: Origin');

function ql_fail(int $status, string $error): never
{
    http_response_code($status);
    echo json_encode(['error' => $error]);
    exit;
}

// CORS: nur die Questlog-Domain(s) aus der Config.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    if (!ql_origin_allowed($origin, (array) ($config['allowed_origins'] ?? []))) {
        ql_fail(403, 'origin');
    }
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Headers: Authorization');
    header('Access-Control-Allow-Methods: GET, OPTIONS');
    header('Access-Control-Max-Age: 600');
}
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'GET') {
    ql_fail(405, 'method');
}

// Bei PHP als CGI/FPM kommt der Header je nach Server unter anderem Namen an (siehe .htaccess).
$auth = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
if ($auth === '' && function_exists('getallheaders')) {
    foreach (getallheaders() as $k => $v) {
        if (strtolower($k) === 'authorization') $auth = $v;
    }
}
if (!preg_match('/^Bearer\s+(\S+)$/', $auth, $m)) {
    ql_fail(401, 'unauthenticated');
}

$now = time();
try {
    $certs = ql_google_certs((string) $config['cache_dir'], $now);
} catch (Throwable $e) {
    ql_fail(502, 'certs');
}
try {
    $uid = ql_verify_firebase_token($m[1], $certs, (string) $config['firebase_project_id'], $now);
} catch (Throwable $e) {
    ql_fail(401, 'invalid token');
}
if (!hash_equals((string) $config['allowed_uid'], $uid)) {
    ql_fail(403, 'forbidden');
}

try {
    $tasks = ql_todoist_tasks((string) $config['todoist_token']);
} catch (Throwable $e) {
    ql_fail(502, 'todoist');
}

echo json_encode(['labels' => (object) ql_group_tasks($tasks), 'fetchedAt' => $now], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
