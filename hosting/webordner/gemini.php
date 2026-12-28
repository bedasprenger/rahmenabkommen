<?php
// KI-Erklärung für das Webhosting (PHP 7.4 oder neuer). Gegenstück zu server/szenario-proxy.mjs.
//
// Der Schlüssel liegt in gemini_key.txt NEBEN public_html, nie im Webordner.
// Der Browser schickt nur die Kennung einer vorgegebenen Auswahl, keinen freien Text.
// Diese Seite im Browser öffnen zeigt, ob alles eingerichtet ist.
declare(strict_types=1);

const MODELL = 'gemini-3.8-flash';
const MAX_PRO_STUNDE = 200;
const WEICHEN = ['bereich', 'instanz', 'entscheid', 'eugh', 'spruch', 'folge'];

function antworte(int $status, array $daten): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($daten, JSON_UNESCAPED_UNICODE);
    exit;
}

// Ordner für Schlüssel und Speicher: neben public_html, auch wenn die Website in einem Unterordner davon liegt.
function privaterOrdner(): string {
    $pos = strpos(__DIR__ . '/', '/public_html/');
    return $pos === false ? dirname(__DIR__) : substr(__DIR__, 0, $pos);
}

$privat = privaterOrdner();
$speicher = $privat . '/vertrag-verfassung-ki';
$schluesseldatei = $privat . '/gemini_key.txt';
// Editoren setzen manchmal ein unsichtbares Zeichen (BOM) an den Anfang.
$schluessel = is_readable($schluesseldatei) ? trim(str_replace("\xEF\xBB\xBF", '', (string) file_get_contents($schluesseldatei))) : '';

$grund = null;
if (is_file(__DIR__ . '/gemini_key.txt')) $grund = 'gemini_key.txt liegt im Webordner. Datei dort löschen und bei Google einen neuen Schlüssel erstellen.';
elseif ($schluessel === '') $grund = 'gemini_key.txt fehlt neben public_html oder ist leer.';
elseif (!function_exists('curl_init')) $grund = 'Die PHP-Erweiterung cURL ist nicht eingeschaltet.';
elseif (!is_dir($speicher) && !@mkdir($speicher, 0700) && !is_dir($speicher)) $grund = 'Der Ordner vertrag-verfassung-ki neben public_html lässt sich nicht anlegen.';
elseif (!is_writable($speicher)) $grund = 'Der Ordner vertrag-verfassung-ki neben public_html ist nicht beschreibbar.';

$methode = $_SERVER['REQUEST_METHOD'] ?? '';
if ($methode === 'GET') antworte(200, $grund === null ? ['bereit' => true] : ['bereit' => false, 'grund' => $grund]);
if ($methode !== 'POST') antworte(405, ['fehler' => 'Nur GET und POST']);
if ($grund !== null) antworte(503, ['fehler' => 'Nicht eingerichtet']);
// Andere Websites können diesen Typ nicht ohne Erlaubnis senden.
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) antworte(415, ['fehler' => 'Nur JSON']);

$roh = (string) file_get_contents('php://input', false, null, 0, 1001);
if (strlen($roh) > 1000) antworte(413, ['fehler' => 'Anfrage zu gross']);
$wahl = json_decode($roh, true);
if (!is_array($wahl)) antworte(400, ['fehler' => 'Ungültige Anfrage']);

if (isset($wahl['fall'])) {
    $kennung = is_string($wahl['fall']) ? 'fall:' . $wahl['fall'] : '';
} else {
    $teile = [];
    foreach (WEICHEN as $w) $teile[] = is_string($wahl[$w] ?? null) ? $wahl[$w] : '';
    $kennung = implode('|', $teile);
}
$texte = require __DIR__ . '/gemini-texte.php';
if (!isset($texte['kennungen'][$kennung])) antworte(400, ['fehler' => 'Unbekannte Auswahl']);
$frage = $texte['fragen'][$texte['kennungen'][$kennung]];

// Es gibt nur wenige Kombinationen, darum wird jede Antwort einmal erzeugt und behalten.
$ablage = $speicher . '/' . sha1(MODELL . "\n" . $frage) . '.txt';
if (is_file($ablage)) antworte(200, ['text' => file_get_contents($ablage)]);

function unterLimit(string $datei): bool {
    $f = fopen($datei, 'c+');
    if (!$f || !flock($f, LOCK_EX)) return false;
    $stunde = intdiv(time(), 3600);
    [$alt, $n] = array_map('intval', explode(' ', stream_get_contents($f) . ' 0'));
    $n = $alt === $stunde ? $n + 1 : 1;
    ftruncate($f, 0); rewind($f); fwrite($f, "$stunde $n"); fclose($f);
    return $n <= MAX_PRO_STUNDE;
}
if (!unterLimit($speicher . '/zaehler')) antworte(429, ['fehler' => 'Stundenlimit erreicht']);

$c = curl_init((getenv('GEMINI_URL') ?: 'https://generativelanguage.googleapis.com') . '/v1beta/models/' . MODELL . ':generateContent');
curl_setopt_array($c, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $schluessel],
    CURLOPT_POSTFIELDS => json_encode(['contents' => [['parts' => [['text' => $frage]]]]]),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_TIMEOUT => 30,
]);
$antwort = curl_exec($c);
$status = curl_getinfo($c, CURLINFO_HTTP_CODE);
$text = '';
if ($antwort !== false && $status === 200) {
    foreach (json_decode($antwort, true)['candidates'][0]['content']['parts'] ?? [] as $teil) $text .= $teil['text'] ?? '';
    $text = trim($text);
}
if ($text === '') {
    error_log("Gemini-Erklärung fehlgeschlagen, Status $status " . curl_error($c));
    antworte(502, ['fehler' => 'Erklärung nicht verfügbar', 'status' => $status]);
}
file_put_contents($ablage, $text, LOCK_EX);
antworte(200, ['text' => $text]);
