<?php
declare(strict_types=1);

require_once __DIR__ . '/_bootstrap.php';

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

    $skills = $pdo->query('SELECT * FROM skills WHERE is_active = 1 ORDER BY sort_order ASC, id ASC')->fetchAll();
    foreach ($skills as &$skill) {
        $skill['icon_path'] = normalizeAssetUrl((string) ($skill['icon_path'] ?? ''));
    }
    unset($skill);

    $technicalArsenal = $pdo->query('SELECT * FROM technical_arsenal WHERE is_active = 1 ORDER BY sort_order ASC, id ASC')->fetchAll();

    $experiences = $pdo->query('SELECT * FROM experiences WHERE is_active = 1 ORDER BY sort_order ASC, id ASC')->fetchAll();

    $works = $pdo->query('SELECT * FROM latest_works WHERE is_active = 1 ORDER BY sort_order ASC, id ASC')->fetchAll();
    foreach ($works as &$work) {
        $work['image_path'] = normalizeAssetUrl((string) ($work['image_path'] ?? ''));
    }
    unset($work);

    $mobileApps = $pdo->query('SELECT * FROM mobile_apps WHERE is_active = 1 ORDER BY sort_order ASC, id ASC')->fetchAll();
    foreach ($mobileApps as &$app) {
        $app['image_path'] = normalizeAssetUrl((string) ($app['image_path'] ?? ''));
    }
    unset($app);

    $freelanceCarousel = $pdo->query("SELECT * FROM freelance_works WHERE is_active = 1 AND layout_type = 'carousel' ORDER BY sort_order ASC, id ASC")->fetchAll();
    foreach ($freelanceCarousel as &$item) {
        $item['image_path'] = normalizeAssetUrl((string) ($item['image_path'] ?? ''));
    }
    unset($item);

    $freelanceShowcase = $pdo->query("SELECT * FROM freelance_works WHERE is_active = 1 AND layout_type = 'showcase' ORDER BY sort_order ASC, id ASC")->fetchAll();
    foreach ($freelanceShowcase as &$item) {
        $item['image_path'] = normalizeAssetUrl((string) ($item['image_path'] ?? ''));
    }
    unset($item);

    $clients = $pdo->query('SELECT * FROM clients WHERE is_active = 1 ORDER BY sort_order ASC, id ASC')->fetchAll();
    foreach ($clients as &$client) {
        $client['logo_path'] = normalizeAssetUrl((string) ($client['logo_path'] ?? ''));
    }
    unset($client);

    $appearance = getSiteAppearance($pdo);

    jsonResponse([
        'ok' => true,
        'profile' => $profile,
        'skills' => $skills,
        'technicalArsenal' => $technicalArsenal,
        'experiences' => $experiences,
        'works' => $works,
        'mobileApps' => $mobileApps,
        'freelanceCarousel' => $freelanceCarousel,
        'freelanceShowcase' => $freelanceShowcase,
        'clients' => $clients,
        'appearance' => $appearance,
    ]);
} catch (Throwable $e) {
    jsonResponse(['ok' => false, 'error' => 'Database unavailable'], 500);
}
