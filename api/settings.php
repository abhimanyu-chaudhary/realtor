<?php
require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];

if (!$pdo) {
    jsonResponse(["error" => "Database connection unavailable"], 500);
}

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT setting_key, setting_value FROM site_settings");
    $settings = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);
    jsonResponse($settings);
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input || !is_array($input)) {
        jsonResponse(["error" => "Invalid payload"], 400);
    }
    
    $stmt = $pdo->prepare("INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)");
    
    foreach ($input as $key => $val) {
        $stmt->execute([$key, is_array($val) ? json_encode($val) : (string)$val]);
    }
    
    jsonResponse(["message" => "Settings updated successfully"]);
}
