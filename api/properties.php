<?php
require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];

if (!$pdo) {
    jsonResponse(["error" => "Database connection unavailable"], 500);
}

if ($method === 'GET') {
    $id = isset($_GET['id']) ? intval($_GET['id']) : null;
    
    if ($id) {
        $stmt = $pdo->prepare("SELECT * FROM properties WHERE id = ?");
        $stmt->execute([$id]);
        $property = $stmt->fetch();
        
        if (!$property) {
            jsonResponse(["error" => "Property not found"], 404);
        }
        
        $imgStmt = $pdo->prepare("SELECT * FROM property_images WHERE property_id = ? ORDER BY sort_order ASC");
        $imgStmt->execute([$id]);
        $property['images'] = $imgStmt->fetchAll();
        
        jsonResponse($property);
    } else {
        $city = $_GET['city'] ?? null;
        $status = $_GET['status'] ?? null;
        $type = $_GET['type'] ?? null;
        $featured = isset($_GET['featured']) ? intval($_GET['featured']) : null;
        
        $sql = "SELECT p.*, 
                (SELECT image_url FROM property_images WHERE property_id = p.id ORDER BY is_primary DESC, sort_order ASC LIMIT 1) as primary_image 
                FROM properties p WHERE 1=1";
        $params = [];
        
        if ($city) {
            $sql .= " AND p.city = ?";
            $params[] = $city;
        }
        if ($status) {
            $sql .= " AND p.status = ?";
            $params[] = $status;
        }
        if ($type) {
            $sql .= " AND p.property_type = ?";
            $params[] = $type;
        }
        if ($featured !== null) {
            $sql .= " AND p.featured = ?";
            $params[] = $featured;
        }
        
        $sql .= " ORDER BY p.created_at DESC";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $properties = $stmt->fetchAll();
        
        foreach ($properties as &$prop) {
            $imgStmt = $pdo->prepare("SELECT image_url FROM property_images WHERE property_id = ? ORDER BY sort_order ASC");
            $imgStmt->execute([$prop['id']]);
            $prop['images'] = array_column($imgStmt->fetchAll(), 'image_url');
        }
        
        jsonResponse($properties);
    }
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input || empty($input['title']) || empty($input['price'])) {
        jsonResponse(["error" => "Invalid input. Title and Price required."], 400);
    }
    
    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $input['title']))) . '-' . time();
    
    $stmt = $pdo->prepare("INSERT INTO properties (title, slug, price, address, city, state, zip, bedrooms, bathrooms, sqft, property_type, status, listing_type, featured, description, features) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    
    $stmt->execute([
        $input['title'],
        $slug,
        $input['price'],
        $input['address'] ?? '',
        $input['city'] ?? 'Bloomfield Hills',
        $input['state'] ?? 'MI',
        $input['zip'] ?? '48304',
        $input['bedrooms'] ?? 3,
        $input['bathrooms'] ?? 2.5,
        $input['sqft'] ?? 2400,
        $input['property_type'] ?? 'Single Family',
        $input['status'] ?? 'Active',
        $input['listing_type'] ?? 'For Sale',
        !empty($input['featured']) ? 1 : 0,
        $input['description'] ?? '',
        is_array($input['features'] ?? null) ? json_encode($input['features']) : ($input['features'] ?? '')
    ]);
    
    $propertyId = $pdo->lastInsertId();
    
    if (!empty($input['images']) && is_array($input['images'])) {
        $imgStmt = $pdo->prepare("INSERT INTO property_images (property_id, image_url, is_primary, sort_order) VALUES (?, ?, ?, ?)");
        foreach ($input['images'] as $index => $imgUrl) {
            $isPrimary = ($index === 0) ? 1 : 0;
            $imgStmt->execute([$propertyId, $imgUrl, $isPrimary, $index]);
        }
    }
    
    jsonResponse(["message" => "Property created successfully", "id" => $propertyId, "slug" => $slug], 201);
}

if ($method === 'DELETE') {
    $id = isset($_GET['id']) ? intval($_GET['id']) : null;
    if (!$id) {
        jsonResponse(["error" => "ID required for deletion"], 400);
    }
    
    $stmt = $pdo->prepare("DELETE FROM properties WHERE id = ?");
    $stmt->execute([$id]);
    
    jsonResponse(["message" => "Property deleted successfully"]);
}
