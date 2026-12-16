<?php
declare(strict_types=1);

require_once __DIR__ . '/_bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['ok' => false, 'message' => 'Method not allowed.'], 405);
}

$input = getRequestData();
$name = trim((string) ($input['name'] ?? ''));
$email = trim((string) ($input['email'] ?? ''));
$subject = trim((string) ($input['subject'] ?? 'Portfolio Inquiry'));
$message = trim((string) ($input['message'] ?? ''));

if ($name === '' || $message === '') {
    jsonResponse(['ok' => false, 'message' => 'Please enter your name and message.'], 422);
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['ok' => false, 'message' => 'Please enter a valid email address.'], 422);
}

try {
    $pdo = getDB();
    $stmt = $pdo->prepare('INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)');
    $stmt->execute([$name, $email !== '' ? $email : 'Not provided', $subject, $message]);

    jsonResponse([
        'ok' => true,
        'id' => (int) $pdo->lastInsertId(),
        'message' => 'Thank you, ' . $name . '! Your message has been saved.',
    ]);
} catch (Throwable $e) {
    jsonResponse(['ok' => false, 'message' => 'Could not save message right now.'], 500);
}
