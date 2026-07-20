<?php
require_once __DIR__ . '/config.php';

$uploadDir = __DIR__ . '/../public/images/properties/';
if (!file_exists($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (empty($_FILES['images'])) {
        jsonResponse(["error" => "No images uploaded"], 400);
    }
    
    $uploadedUrls = [];
    $files = $_FILES['images'];
    $fileCount = is_array($files['name']) ? count($files['name']) : 1;
    
    for ($i = 0; $i < $fileCount; $i++) {
        $tmpName = is_array($files['tmp_name']) ? $files['tmp_name'][$i] : $files['tmp_name'];
        $name = is_array($files['name']) ? $files['name'][$i] : $files['name'];
        $error = is_array($files['error']) ? $files['error'][$i] : $files['error'];
        
        if ($error === UPLOAD_ERR_OK) {
            $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
            $allowed = ['jpg', 'jpeg', 'png', 'webp', 'avif'];
            
            if (in_array($ext, $allowed)) {
                $filename = 'prop_' . uniqid() . '_' . time() . '.' . $ext;
                $targetFile = $uploadDir . $filename;
                
                if (move_uploaded_file($tmpName, $targetFile)) {
                    $uploadedUrls[] = '/images/properties/' . $filename;
                }
            }
        }
    }
    
    if (empty($uploadedUrls)) {
        jsonResponse(["error" => "Failed to save uploaded image(s)"], 500);
    }
    
    jsonResponse([
        "message" => "Files uploaded successfully",
        "urls" => $uploadedUrls
    ]);
}
