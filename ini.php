<?php

$headers = [
    'Authorization: Bearer BQDia5wROdMeISPAvLsmethv0WTCEaAeQA6w5Tg5k28o1py24K14_8gyV75cZ4hFsadlgKbDHFye1H1HbhUcOq4sKcoT5djfb6lA6iWX5CEF-JOd98l3PBvgH_EQAnaOI7B6v4kO6rY',
];
$ch = curl_init();
$url = 'https://api.spotify.com/v1/browse/new-releases';
curl_setopt($ch , CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);

$resultado = curl_exec($ch);

if (curl_errno($ch)) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Curl error',
        'message' => curl_error($ch)
    ]);
    curl_close($ch);
    exit;
}

$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
if ($http_code !== 200) {
    http_response_code($http_code);
    echo json_encode([
        'error' => 'HTTP error',
        'http_code' => $http_code,
        'response' => $resultado
    ]);
    curl_close($ch);
    exit;
}

$json = json_decode($resultado, true);
if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(500);
    echo json_encode([
        'error' => 'JSON decode error',
        'message' => json_last_error_msg(),
        'raw_response' => $resultado
    ]);
    curl_close($ch);
    exit;
}

header('Content-Type: application/json');
echo json_encode($json);
curl_close($ch);