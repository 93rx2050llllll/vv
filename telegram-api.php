<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$credentialsPath = __DIR__ . '/telegram.credentials.json';
if (!file_exists($credentialsPath)) {
    echo json_encode(['ok' => false, 'error' => 'telegram.credentials.json not found']);
    exit;
}

$credentials = json_decode(file_get_contents($credentialsPath), true);
$botToken = $credentials['BOT_TOKEN'] ?? '';
$chatId = $credentials['CHAT_ID'] ?? '';

if (empty($botToken) || empty($chatId)) {
    echo json_encode(['ok' => false, 'error' => 'Invalid Telegram credentials']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['ok' => false, 'error' => 'Invalid request method']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$message = trim((string)($input['text'] ?? ''));

if ($message === '') {
    echo json_encode(['ok' => false, 'error' => 'No message']);
    exit;
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$finalMessage = $message . "\n\n🌐 IP: " . $ip;

$postData = [
    'chat_id' => $chatId,
    'text' => $finalMessage,
    'parse_mode' => 'HTML'
];

$ch = curl_init("https://api.telegram.org/bot{$botToken}/sendMessage");
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($postData));
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
curl_setopt($ch, CURLOPT_TIMEOUT, 10);
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($response === false || $httpCode >= 400) {
    echo json_encode(['ok' => false, 'error' => 'Telegram request failed']);
    exit;
}

echo json_encode(['ok' => true, 'ip' => $ip]);
