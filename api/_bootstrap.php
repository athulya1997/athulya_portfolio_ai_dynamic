<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';

function startAdminSession(): void
{
    if (session_status() === PHP_SESSION_NONE) {
        session_set_cookie_params([
            'lifetime' => 86400 * 7,
            'path' => '/',
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();
    }
}

function jsonResponse(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function getRequestData(): array
{
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
    if (stripos($contentType, 'application/json') !== false) {
        $raw = file_get_contents('php://input');
        $decoded = json_decode($raw ?: '', true);
        if (is_array($decoded)) {
            return $decoded;
        }
    }
    return $_POST;
}

function requireAdmin(): array
{
    startAdminSession();
    if (empty($_SESSION['admin_user']) || !is_array($_SESSION['admin_user'])) {
        jsonResponse(['ok' => false, 'message' => 'Authentication required.'], 401);
    }
    return $_SESSION['admin_user'];
}

function normalizeAssetUrl(?string $path): string
{
    $p = trim((string) $path);
    if ($p === '') {
        return '';
    }
    if (preg_match('#^https?://#i', $p)) {
        return $p;
    }
    return '/' . ltrim($p, '/');
}

function resolveUploadBaseDir(): string
{
    $rootDir = dirname(__DIR__);
    $publicAssets = $rootDir . DIRECTORY_SEPARATOR . 'public' . DIRECTORY_SEPARATOR . 'assets';
    if (is_dir($publicAssets)) {
        return $publicAssets . DIRECTORY_SEPARATOR . 'uploads';
    }
    return $rootDir . DIRECTORY_SEPARATOR . 'assets' . DIRECTORY_SEPARATOR . 'uploads';
}

function ensureMediaTable(PDO $pdo): void
{
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS media_files (
            id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(180) NOT NULL UNIQUE,
            mime_type VARCHAR(100) NOT NULL,
            file_data LONGBLOB NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4"
    );
}

function handleFileUpload(string $fieldName, string $subDir, array $allowedExts = ['png', 'jpg', 'jpeg', 'webp', 'svg']): ?string
{
    if (!isset($_FILES[$fieldName]) || !is_array($_FILES[$fieldName])) {
        return null;
    }

    $file = $_FILES[$fieldName];
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) {
        return null;
    }

    if (($file['error'] ?? UPLOAD_ERR_OK) !== UPLOAD_ERR_OK) {
        jsonResponse(['ok' => false, 'message' => 'File upload failed (error code ' . (int) $file['error'] . ').'], 422);
    }

    if (($file['size'] ?? 0) > 12 * 1024 * 1024) {
        jsonResponse(['ok' => false, 'message' => 'Uploaded file must be 12 MB or smaller.'], 422);
    }

    $ext = strtolower(pathinfo((string) ($file['name'] ?? ''), PATHINFO_EXTENSION));
    if (!in_array($ext, $allowedExts, true)) {
        jsonResponse(['ok' => false, 'message' => 'Unsupported file format: .' . htmlspecialchars($ext)], 422);
    }

    $safeSubDir = preg_replace('/[^a-z0-9_-]/i', '', $subDir);
    $baseName = pathinfo((string) ($file['name'] ?? 'file'), PATHINFO_FILENAME);
    $slug = strtolower(trim((string) preg_replace('/[^a-z0-9]+/i', '-', $baseName), '-'));
    if ($slug === '') {
        $slug = 'asset';
    }
    $filename = $slug . '-' . bin2hex(random_bytes(4)) . '.' . $ext;

    $persistDb = in_array(strtolower((string) getenv('DB_PERSIST_UPLOADS')), ['1', 'true', 'yes', 'on'], true);
    if ($persistDb) {
        $mimeMap = [
            'png'  => 'image/png',
            'jpg'  => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'webp' => 'image/webp',
            'svg'  => 'image/svg+xml',
            'pdf'  => 'application/pdf',
        ];
        $mimeType = $mimeMap[$ext] ?? 'application/octet-stream';
        $bytes = file_get_contents((string) $file['tmp_name']);
        if ($bytes === false) {
            jsonResponse(['ok' => false, 'message' => 'Failed to read uploaded file.'], 500);
        }
        $mediaKey = $safeSubDir . '-' . $filename;
        $pdo = getDB();
        ensureMediaTable($pdo);
        $stmt = $pdo->prepare('INSERT INTO media_files (name, mime_type, file_data) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE mime_type = VALUES(mime_type), file_data = VALUES(file_data)');
        $stmt->execute([$mediaKey, $mimeType, $bytes]);
        return '/api/media.php?name=' . rawurlencode($mediaKey);
    }

    $targetDir = resolveUploadBaseDir() . DIRECTORY_SEPARATOR . $safeSubDir;
    if (!is_dir($targetDir) && !mkdir($targetDir, 0775, true) && !is_dir($targetDir)) {
        jsonResponse(['ok' => false, 'message' => 'Unable to create upload directory.'], 500);
    }

    $destPath = $targetDir . DIRECTORY_SEPARATOR . $filename;

    if (!move_uploaded_file((string) $file['tmp_name'], $destPath)) {
        jsonResponse(['ok' => false, 'message' => 'Failed to save uploaded file.'], 500);
    }

    return '/assets/uploads/' . $safeSubDir . '/' . $filename;
}

function ensureAppearanceTable(PDO $pdo): void
{
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS site_appearance (
            id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
            theme_id VARCHAR(64) NOT NULL DEFAULT 'midnight-cyber',
            design_id VARCHAR(64) NOT NULL DEFAULT 'executive-glass',
            layout_id VARCHAR(64) NOT NULL DEFAULT 'asymmetric-modern',
            font_id VARCHAR(64) NOT NULL DEFAULT 'preset',
            section_layouts TEXT NULL,
            custom_accent VARCHAR(16) NOT NULL DEFAULT '',
            radius_scale VARCHAR(24) NOT NULL DEFAULT 'preset',
            blur_level VARCHAR(24) NOT NULL DEFAULT 'preset',
            ambient_effects TINYINT(1) NOT NULL DEFAULT 1,
            font_scale VARCHAR(24) NOT NULL DEFAULT 'standard',
            allow_visitor_switch TINYINT(1) NOT NULL DEFAULT 0,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4"
    );

    try {
        $col = $pdo->query("SHOW COLUMNS FROM site_appearance LIKE 'layout_id'")->fetch();
        if (!$col) {
            $pdo->exec("ALTER TABLE site_appearance ADD COLUMN layout_id VARCHAR(64) NOT NULL DEFAULT 'asymmetric-modern' AFTER design_id");
        }
        $fontCol = $pdo->query("SHOW COLUMNS FROM site_appearance LIKE 'font_id'")->fetch();
        if (!$fontCol) {
            $pdo->exec("ALTER TABLE site_appearance ADD COLUMN font_id VARCHAR(64) NOT NULL DEFAULT 'preset' AFTER layout_id");
        }
        $secCol = $pdo->query("SHOW COLUMNS FROM site_appearance LIKE 'section_layouts'")->fetch();
        if (!$secCol) {
            $pdo->exec("ALTER TABLE site_appearance ADD COLUMN section_layouts TEXT NULL AFTER font_id");
        }
    } catch (Throwable $e) {
        // ignore if column check fails
    }
}

function getSiteAppearance(PDO $pdo): array
{
    $defaults = [
        'theme_id' => 'midnight-cyber',
        'design_id' => 'executive-glass',
        'layout_id' => 'asymmetric-modern',
        'font_id' => 'preset',
        'section_layouts' => '{}',
        'custom_accent' => '',
        'radius_scale' => 'preset',
        'blur_level' => 'preset',
        'ambient_effects' => 1,
        'font_scale' => 'standard',
        'allow_visitor_switch' => 0,
        'updated_at' => null,
    ];

    try {
        ensureAppearanceTable($pdo);
        $row = $pdo->query('SELECT * FROM site_appearance WHERE id = 1')->fetch();
        if (is_array($row)) {
            return array_merge($defaults, $row);
        }
        $pdo->exec("INSERT IGNORE INTO site_appearance (id) VALUES (1)");
        $row = $pdo->query('SELECT * FROM site_appearance WHERE id = 1')->fetch();
        if (is_array($row)) {
            return array_merge($defaults, $row);
        }
    } catch (Throwable $e) {
        // Fallback to defaults if table creation is restricted
    }

    return $defaults;
}

function ensureProfileTechColumns(PDO $pdo): void
{
    try {
        $col1 = $pdo->query("SHOW COLUMNS FROM site_profile LIKE 'about_stack_tags'")->fetch();
        if (!$col1) {
            $pdo->exec("ALTER TABLE site_profile ADD COLUMN about_stack_tags TEXT NULL");
            $pdo->exec("UPDATE site_profile SET about_stack_tags = 'Core PHP, WordPress, React, Laravel' WHERE id = 1 AND (about_stack_tags IS NULL OR about_stack_tags = '')");
        }
        $col2 = $pdo->query("SHOW COLUMNS FROM site_profile LIKE 'hero_tech_chips'")->fetch();
        if (!$col2) {
            $pdo->exec("ALTER TABLE site_profile ADD COLUMN hero_tech_chips TEXT NULL");
            $pdo->exec("UPDATE site_profile SET hero_tech_chips = 'React, Laravel, WordPress, Django, JS' WHERE id = 1 AND (hero_tech_chips IS NULL OR hero_tech_chips = '')");
        }
        $col3 = $pdo->query("SHOW COLUMNS FROM site_profile LIKE 'about_float_icons'")->fetch();
        if (!$col3) {
            $pdo->exec("ALTER TABLE site_profile ADD COLUMN about_float_icons TEXT NULL");
            $pdo->exec("UPDATE site_profile SET about_float_icons = 'Code, PHP, Server' WHERE id = 1 AND (about_float_icons IS NULL OR about_float_icons = '')");
        }
    } catch (Throwable $e) {
        // ignore if schema check is restricted
    }
}
