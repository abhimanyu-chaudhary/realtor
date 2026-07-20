<?php
require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];

if (!$pdo) {
    jsonResponse(["error" => "Database connection unavailable"], 500);
}

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM blogs ORDER BY created_at DESC");
    jsonResponse($stmt->fetchAll());
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input || empty($input['title']) || empty($input['content'])) {
        jsonResponse(["error" => "Title and content are required"], 400);
    }
    
    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $input['title']))) . '-' . time();
    
    $stmt = $pdo->prepare("INSERT INTO blogs (title, slug, category, excerpt, content, author, read_time, cover_image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        $input['title'],
        $slug,
        $input['category'] ?? 'Michigan Market Insights',
        $input['excerpt'] ?? substr(strip_tags($input['content']), 0, 150) . '...',
        $input['content'],
        $input['author'] ?? 'Akankshya',
        $input['read_time'] ?? '4 min read',
        $input['cover_image'] ?? 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80'
    ]);
    
    jsonResponse(["message" => "Blog post created", "id" => $pdo->lastInsertId(), "slug" => $slug], 201);
}
