<?php
declare(strict_types=1);

require_once __DIR__ . '/_bootstrap.php';

$name = trim((string) ($_GET['name'] ?? ''));
if ($name === '' || !preg_match('/^[a-z0-9._-]+$/i', $name)) {
    http_response_code(404);
    exit;
}

try {
    $pdo = getDB();
    ensureMediaTable($pdo);
    $stmt = $pdo->prepare('SELECT mime_type, file_data FROM media_files WHERE name = ? LIMIT 1');
    $stmt->execute([$name]);
    $row = $stmt->fetch();
    if (!$row) {
        http_response_code(404);
        exit;
    }

    header('Content-Type: ' . $row['mime_type']);
    header('Cache-Control: public, max-age=31536000, immutable');
    if ($row['mime_type'] === 'application/pdf') {
        header('Content-Disposition: inline; filename="' . basename($name) . '"');
    }
    echo $row['file_data'];
} catch (Throwable $e) {
    http_response_code(500);
}
