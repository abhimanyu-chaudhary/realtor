<?php
require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];

if (!$pdo) {
    jsonResponse(["error" => "Database connection unavailable"], 500);
}

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT i.*, p.title as property_title FROM inquiries i LEFT JOIN properties p ON i.property_id = p.id ORDER BY i.created_at DESC");
    jsonResponse($stmt->fetchAll());
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input || empty($input['full_name']) || empty($input['email']) || empty($input['phone'])) {
        jsonResponse(["error" => "Name, email, and phone are required"], 400);
    }
    
    $stmt = $pdo->prepare("INSERT INTO inquiries (full_name, email, phone, inquiry_type, property_id, preferred_time, message, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        $input['full_name'],
        $input['email'],
        $input['phone'],
        $input['inquiry_type'] ?? 'General',
        $input['property_id'] ?? null,
        $input['preferred_time'] ?? null,
        $input['message'] ?? 'Interested in Michigan real estate services.',
        'New'
    ]);
    
    jsonResponse(["message" => "Inquiry submitted successfully", "id" => $pdo->lastInsertId()], 201);
}
