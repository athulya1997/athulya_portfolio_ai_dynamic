<?php
declare(strict_types=1);

require_once __DIR__ . '/../_bootstrap.php';

startAdminSession();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $user = $_SESSION['admin_user'] ?? null;
    jsonResponse([
        'ok' => true,
        'authenticated' => is_array($user) && !empty($user['id']),
        'user' => is_array($user) ? $user : null,
    ]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['ok' => false, 'message' => 'Method not allowed.'], 405);
}

$input = getRequestData();
$action = trim((string) ($input['action'] ?? 'login'));

if ($action === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], (bool) $params['secure'], (bool) $params['httponly']);
    }
    session_destroy();
    jsonResponse(['ok' => true, 'authenticated' => false]);
}

if ($action === 'change_password') {
    $admin = requireAdmin();
    $currentPassword = (string) ($input['current_password'] ?? '');
    $newPassword = (string) ($input['new_password'] ?? '');

    if ($currentPassword === '' || strlen($newPassword) < 6) {
        jsonResponse(['ok' => false, 'message' => 'Current password is required and new password must be at least 6 characters.'], 422);
    }

    $pdo = getDB();
    $stmt = $pdo->prepare('SELECT id, password_hash FROM admin_users WHERE id = ? LIMIT 1');
    $stmt->execute([(int) $admin['id']]);
    $row = $stmt->fetch();

    if (!$row || !password_verify($currentPassword, (string) $row['password_hash'])) {
        jsonResponse(['ok' => false, 'message' => 'Current password is incorrect.'], 403);
    }

    $newHash = password_hash($newPassword, PASSWORD_DEFAULT);
    $upd = $pdo->prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?');
    $upd->execute([$newHash, (int) $admin['id']]);

    jsonResponse(['ok' => true, 'message' => 'Password updated successfully.']);
}

$username = trim((string) ($input['username'] ?? ''));
$password = (string) ($input['password'] ?? '');

if ($username === '' || $password === '') {
    jsonResponse(['ok' => false, 'message' => 'Please enter username and password.'], 422);
}

try {
    $pdo = getDB();
    $stmt = $pdo->prepare('SELECT id, username, full_name, password_hash FROM admin_users WHERE username = ? LIMIT 1');
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($password, (string) $user['password_hash'])) {
        jsonResponse(['ok' => false, 'message' => 'Invalid username or password.'], 401);
    }

    session_regenerate_id(true);
    $_SESSION['admin_user'] = [
        'id' => (int) $user['id'],
        'username' => (string) $user['username'],
        'full_name' => (string) $user['full_name'],
    ];

    jsonResponse([
        'ok' => true,
        'authenticated' => true,
        'user' => $_SESSION['admin_user'],
    ]);
} catch (Throwable $e) {
    jsonResponse(['ok' => false, 'message' => 'Authentication failed due to server error.'], 500);
}
