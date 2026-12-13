<?php
// Tests für den Proxy: php proxy/tests/run.php
declare(strict_types=1);
require dirname(__DIR__) . '/lib.php';

$fails = 0;
function check(string $name, bool $ok): void
{
    global $fails;
    echo ($ok ? 'ok   ' : 'FAIL ') . $name . PHP_EOL;
    if (!$ok) $fails++;
}
function throws(callable $f, string $reason): bool
{
    try { $f(); return false; } catch (RuntimeException $e) { return $e->getMessage() === $reason; }
}
function b64u(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }
function sign(array $payload, $key, string $kid = 'k1', string $alg = 'RS256'): string
{
    $h = b64u(json_encode(['alg' => $alg, 'kid' => $kid, 'typ' => 'JWT']));
    $p = b64u(json_encode($payload));
    openssl_sign("$h.$p", $sig, $key, OPENSSL_ALGO_SHA256);
    return "$h.$p." . b64u($sig);
}
function makeKey(): array
{
    $key = openssl_pkey_new(['private_key_bits' => 2048, 'private_key_type' => OPENSSL_KEYTYPE_RSA]);
    $csr = openssl_csr_new(['commonName' => 'test'], $key);
    openssl_x509_export(openssl_csr_sign($csr, null, $key, 1), $pem);
    return [$key, $pem];
}

[$key, $pem] = makeKey();
[$otherKey] = makeKey();
$certs = ['k1' => $pem];
$pid = 'questlog-85f26';
$now = 1_800_000_000;
$good = ['aud' => $pid, 'iss' => "https://securetoken.google.com/$pid", 'sub' => 'uid123', 'iat' => $now - 100, 'exp' => $now + 3000, 'auth_time' => $now - 100];

check('gültiges Token liefert uid', ql_verify_firebase_token(sign($good, $key), $certs, $pid, $now) === 'uid123');
check('falscher Schlüssel', throws(fn() => ql_verify_firebase_token(sign($good, $otherKey), $certs, $pid, $now), 'signature'));
check('unbekannte kid', throws(fn() => ql_verify_firebase_token(sign($good, $key, 'x'), $certs, $pid, $now), 'kid'));
check('alg none', throws(fn() => ql_verify_firebase_token(sign($good, $key, 'k1', 'none'), $certs, $pid, $now), 'alg'));
check('falsches aud', throws(fn() => ql_verify_firebase_token(sign(['aud' => 'x'] + $good, $key), $certs, $pid, $now), 'aud'));
check('falsches iss', throws(fn() => ql_verify_firebase_token(sign(['iss' => 'x'] + $good, $key), $certs, $pid, $now), 'iss'));
check('abgelaufen', throws(fn() => ql_verify_firebase_token(sign(['exp' => $now - 61] + $good, $key), $certs, $pid, $now), 'expired'));
check('iat in der Zukunft', throws(fn() => ql_verify_firebase_token(sign(['iat' => $now + 600] + $good, $key), $certs, $pid, $now), 'iat'));
check('leeres sub', throws(fn() => ql_verify_firebase_token(sign(['sub' => ''] + $good, $key), $certs, $pid, $now), 'sub'));
$t = sign($good, $key);
$parts = explode('.', $t);
$parts[1] = b64u(json_encode(['sub' => 'evil'] + $good));
check('veränderter Payload', throws(fn() => ql_verify_firebase_token(implode('.', $parts), $certs, $pid, $now), 'signature'));
check('kaputtes Token', throws(fn() => ql_verify_firebase_token('abc', $certs, $pid, $now), 'malformed'));

$g = ql_group_tasks([
    ['id' => '1', 'content' => 'Ohne Datum', 'labels' => ['quest-studium'], 'child_order' => 1],
    ['id' => '2', 'content' => 'Später', 'labels' => ['Quest-Studium', 'privat'], 'due' => ['date' => '2026-12-20', 'string' => '20. Dez', 'is_recurring' => false]],
    ['id' => '3', 'content' => 'Früher', 'labels' => ['quest-studium', 'quest-selbststaendigkeit'], 'due' => ['date' => '2026-12-12', 'string' => 'morgen', 'is_recurring' => true]],
    ['id' => '4', 'content' => 'Kein Quest-Label', 'labels' => ['privat']],
    ['id' => '5', 'content' => 'Erledigt', 'labels' => ['quest-studium'], 'checked' => true],
    ['id' => '6', 'content' => 'Nur Präfix', 'labels' => ['quest-']],
]);
check('nur Quest-Labels als Gruppen', array_keys($g) === ['quest-selbststaendigkeit', 'quest-studium']);
check('sortiert nach Fälligkeit, ohne Datum zuletzt', array_column($g['quest-studium'], 'id') === ['3', '2', '1']);
check('Aufgabe mit zwei Quest-Labels in beiden', array_column($g['quest-selbststaendigkeit'], 'id') === ['3']);
check('Link zur Aufgabe', $g['quest-studium'][0]['url'] === 'https://app.todoist.com/app/task/3');
check('Fälligkeit übernommen', $g['quest-studium'][0]['due'] === ['date' => '2026-12-12', 'string' => 'morgen', 'isRecurring' => true]);
$pg = ql_group_tasks([
    ['id' => '1', 'content' => 'A', 'labels' => ['quest-x'], 'project_id' => 'p1'],
    ['id' => '2', 'content' => 'B', 'labels' => ['quest-x'], 'project_id' => 'p9'],
], false, ['p1' => 'Studium']);
check('Projektname übernommen', $pg['quest-x'][0]['project'] === 'Studium' && $pg['quest-x'][0]['projectId'] === 'p1');
check('unbekanntes Projekt leer', $pg['quest-x'][1]['project'] === '');
check('keine internen Felder', !array_key_exists('_order', $g['quest-studium'][0]));

$c = ql_group_tasks([
    ['id' => '7', 'content' => 'Später erledigt', 'labels' => ['quest-studium'], 'completed_at' => '2026-12-10T09:00:00.000000Z'],
    ['id' => '8', 'content' => 'Früher erledigt', 'labels' => ['quest-studium'], 'checked' => true, 'completed_at' => '2026-12-08T18:30:00.000000Z'],
    ['id' => '9', 'content' => 'Offen', 'labels' => ['quest-studium']],
], true);
check('erledigt: nur erledigte, nach Erledigungszeit', array_column($c['quest-studium'], 'id') === ['8', '7']);
check('erledigt: completedAt übernommen', $c['quest-studium'][0]['completedAt'] === '2026-12-08T18:30:00.000000Z');
check('offen: kein completedAt', !array_key_exists('completedAt', $g['quest-studium'][0]));

check('Zeitraum gültig', ql_parse_range('2026-12-07T00:00:00Z', '2026-12-14T00:00:00Z') === [strtotime('2026-12-07T00:00:00Z'), strtotime('2026-12-14T00:00:00Z')]);
check('Zeitraum mit Offset', ql_parse_range('2026-12-06T23:00:00.000Z', '2026-12-13T23:00:00+00:00')[1] === strtotime('2026-12-13T23:00:00Z'));
check('Zeitraum verdreht', throws(fn() => ql_parse_range('2026-12-14T00:00:00Z', '2026-12-07T00:00:00Z'), 'range'));
check('Zeitraum zu lang', throws(fn() => ql_parse_range('2026-01-01T00:00:00Z', '2026-12-01T00:00:00Z'), 'range'));
check('Zeitraum kein Datum', throws(fn() => ql_parse_range('gestern', '2026-12-07T00:00:00Z'), 'range'));

$allowed = ['https://questlog-85f26.web.app', 'https://questlog-85f26--*.web.app'];
check('Origin exakt', ql_origin_allowed('https://questlog-85f26.web.app', $allowed));
check('Origin Vorschau', ql_origin_allowed('https://questlog-85f26--pr12-abc.web.app', $allowed));
check('fremder Origin', !ql_origin_allowed('https://evil.example', $allowed));
check('Origin mit Anhang', !ql_origin_allowed('https://questlog-85f26.web.app.evil.example', $allowed));
check('Vorschau mit Punkt im Platzhalter', !ql_origin_allowed('https://questlog-85f26--x.evil.web.app', $allowed));

// Ende-zu-Ende über den eingebauten PHP-Server (ohne Netz: Schlüssel aus dem Cache).
$dir = sys_get_temp_dir() . '/ql-proxy-' . getmypid();
@mkdir("$dir/public/../cache", 0700, true);
@mkdir("$dir/public", 0700, true);
copy(dirname(__DIR__) . '/lib.php', "$dir/lib.php");
copy(dirname(__DIR__) . '/public/index.php', "$dir/public/index.php");
file_put_contents("$dir/config.php", '<?php return ' . var_export([
    'todoist_token' => 'x', 'allowed_uid' => 'uid123', 'firebase_project_id' => $pid,
    'allowed_origins' => ['https://questlog-85f26.web.app'], 'cache_dir' => "$dir/cache",
], true) . ';');
file_put_contents("$dir/cache/securetoken-certs.json", json_encode(['expires' => time() + 3600, 'certs' => $certs]));
$port = 18000 + getmypid() % 1000;
$proc = proc_open([PHP_BINARY, '-S', "127.0.0.1:$port", '-t', "$dir/public"], [1 => ['file', '/dev/null', 'w'], 2 => ['file', '/dev/null', 'w']], $pipes);
usleep(400_000);
function req(int $port, string $method, array $headers): array
{
    $ctx = stream_context_create(['http' => ['method' => $method, 'header' => implode("\r\n", $headers), 'ignore_errors' => true, 'timeout' => 15]]);
    $body = @file_get_contents("http://127.0.0.1:$port/", false, $ctx);
    preg_match('#HTTP/\S+ (\d+)#', $http_response_header[0] ?? '', $m);
    return [(int) ($m[1] ?? 0), $body, implode("\n", $http_response_header ?? [])];
}
$o = 'Origin: https://questlog-85f26.web.app';
$live = ['iat' => time() - 10, 'exp' => time() + 3000, 'auth_time' => time() - 10] + $good;
[$s, , $h] = req($port, 'OPTIONS', [$o]);
check('Preflight 204 mit CORS', $s === 204 && str_contains($h, 'Access-Control-Allow-Origin: https://questlog-85f26.web.app'));
[$s] = req($port, 'GET', ['Origin: https://evil.example']);
check('fremder Origin 403', $s === 403);
[$s] = req($port, 'GET', [$o]);
check('ohne Token 401', $s === 401);
[$s] = req($port, 'GET', [$o, 'Authorization: Bearer ' . sign($live, $otherKey)]);
check('gefälschtes Token 401', $s === 401);
[$s] = req($port, 'GET', [$o, 'Authorization: Bearer ' . sign(['sub' => 'fremd'] + $live, $key)]);
check('fremde uid 403', $s === 403);
[$s, $b] = req($port, 'GET', [$o, 'Authorization: Bearer ' . sign($live, $key)]);
check('eigene uid erreicht Todoist (hier 502, da Token/Netz fehlt)', $s === 502 && str_contains((string) $b, 'todoist'));
function reqUrl(int $port, string $path, array $headers): int
{
    $ctx = stream_context_create(['http' => ['method' => 'GET', 'header' => implode("\r\n", $headers), 'ignore_errors' => true, 'timeout' => 15]]);
    @file_get_contents("http://127.0.0.1:$port$path", false, $ctx);
    preg_match('#HTTP/\S+ (\d+)#', $http_response_header[0] ?? '', $m);
    return (int) ($m[1] ?? 0);
}
$auth = 'Authorization: Bearer ' . sign($live, $key);
check('erledigt ohne Zeitraum 400', reqUrl($port, '/?completed=1', [$o, $auth]) === 400);
check('erledigt mit Zeitraum erreicht Todoist (502)', reqUrl($port, '/?completed=1&since=2026-12-07T00:00:00Z&until=2026-12-14T00:00:00Z', [$o, $auth]) === 502);
check('erledigt ohne Token 401', reqUrl($port, '/?completed=1&since=2026-12-07T00:00:00Z&until=2026-12-14T00:00:00Z', [$o]) === 401);
proc_terminate($proc);

echo $fails === 0 ? "Alle Tests bestanden\n" : "$fails Test(s) fehlgeschlagen\n";
exit($fails === 0 ? 0 : 1);
