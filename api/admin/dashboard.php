<?php
declare(strict_types=1);

require_once __DIR__ . '/../_bootstrap.php';

$admin = requireAdmin();

try {
    $pdo = getDB();
    ensureProfileTechColumns($pdo);
    ensureMobileAppsTable($pdo);
    ensureLatestWorksSourceColumn($pdo);
    ensureTechnicalArsenalTable($pdo);
    ensureProjectDetailsColumns($pdo);

    $profile = $pdo->query('SELECT * FROM site_profile WHERE id = 1')->fetch() ?: null;
    if ($profile) {
        foreach (['brand_logo_header', 'brand_logo_footer', 'hero_image', 'banner_badge_image', 'about_image', 'cv_file', 'contact_image'] as $col) {
            if (isset($profile[$col])) {
                $profile[$col] = normalizeAssetUrl((string) $profile[$col]);
            }
        }
    }

    $skills = $pdo->query('SELECT * FROM skills ORDER BY sort_order ASC, id ASC')->fetchAll();
    foreach ($skills as &$skill) {
        $skill['icon_path'] = normalizeAssetUrl((string) ($skill['icon_path'] ?? ''));
    }
    unset($skill);

    $technicalArsenal = $pdo->query('SELECT * FROM technical_arsenal ORDER BY sort_order ASC, id ASC')->fetchAll();

    $experiences = $pdo->query('SELECT * FROM experiences ORDER BY sort_order ASC, id ASC')->fetchAll();

    $works = $pdo->query('SELECT * FROM latest_works ORDER BY sort_order ASC, id ASC')->fetchAll();
    foreach ($works as &$work) {
        $work['image_path'] = normalizeAssetUrl((string) ($work['image_path'] ?? ''));
    }
    unset($work);

    $mobileApps = $pdo->query('SELECT * FROM mobile_apps ORDER BY sort_order ASC, id ASC')->fetchAll();
    foreach ($mobileApps as &$app) {
        $app['image_path'] = normalizeAssetUrl((string) ($app['image_path'] ?? ''));
    }
    unset($app);

    $freelance = $pdo->query('SELECT * FROM freelance_works ORDER BY sort_order ASC, id ASC')->fetchAll();
    foreach ($freelance as &$item) {
        $item['image_path'] = normalizeAssetUrl((string) ($item['image_path'] ?? ''));
    }
    unset($item);

    $clients = $pdo->query('SELECT * FROM clients ORDER BY sort_order ASC, id ASC')->fetchAll();
    foreach ($clients as &$client) {
        $client['logo_path'] = normalizeAssetUrl((string) ($client['logo_path'] ?? ''));
    }
    unset($client);

    $messages = $pdo->query('SELECT * FROM contact_messages ORDER BY created_at DESC, id DESC')->fetchAll();

    $appearance = getSiteAppearance($pdo);

    jsonResponse([
        'ok' => true,
        'user' => $admin,
        'profile' => $profile,
        'skills' => $skills,
        'technicalArsenal' => $technicalArsenal,
        'experiences' => $experiences,
        'works' => $works,
        'mobileApps' => $mobileApps,
        'freelanceWorks' => $freelance,
        'clients' => $clients,
        'messages' => $messages,
        'appearance' => $appearance,
    ]);
} catch (Throwable $e) {
    jsonResponse(['ok' => false, 'message' => 'Failed to load dashboard data.'], 500);
}
