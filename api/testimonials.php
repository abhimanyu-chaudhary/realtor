<?php
require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];

if (!$pdo) {
    jsonResponse(["error" => "Database connection unavailable"], 500);
}

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM testimonials ORDER BY created_at DESC");
    jsonResponse($stmt->fetchAll());
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input || empty($input['client_name']) || empty($input['quote'])) {
        jsonResponse(["error" => "Client name and quote are required"], 400);
    }
    
    $stmt = $pdo->prepare("INSERT INTO testimonials (client_name, location, transaction_type, rating, quote, full_review, client_avatar, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        $input['client_name'],
        $input['location'] ?? 'Michigan',
        $input['transaction_type'] ?? 'Bought Home',
        $input['rating'] ?? 5,
        $input['quote'],
        $input['full_review'] ?? $input['quote'],
        $input['client_avatar'] ?? null,
        !empty($input['featured']) ? 1 : 1
    ]);
    
    jsonResponse(["message" => "Testimonial added successfully", "id" => $pdo->lastInsertId()], 201);
}

if ($method === 'DELETE') {
    $id = isset($_GET['id']) ? intval($_GET['id']) : null;
    if (!$id) {
        jsonResponse(["error" => "ID required"], 400);
    }
    
    $stmt = $pdo->prepare("DELETE FROM testimonials WHERE id = ?");
    $stmt->execute([$id]);
    jsonResponse(["message" => "Testimonial deleted"]);
}
