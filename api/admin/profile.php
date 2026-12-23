<?php
declare(strict_types=1);

require_once __DIR__ . '/../_bootstrap.php';

requireAdmin();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['ok' => false, 'message' => 'Method not allowed.'], 405);
}

$input = getRequestData();

try {
    $pdo = getDB();
    ensureProfileTechColumns($pdo);
    $existing = $pdo->query('SELECT * FROM site_profile WHERE id = 1')->fetch() ?: [];

    $pickText = static function (string $key, string $fallback = '') use ($input, $existing): string {
        if (array_key_exists($key, $input)) {
            return trim((string) $input[$key]);
        }
        return (string) ($existing[$key] ?? $fallback);
    };

    $brandLogoHeader = handleFileUpload('brand_logo_header_file', 'profile') ?? $pickText('brand_logo_header');
    $brandLogoFooter = handleFileUpload('brand_logo_footer_file', 'profile') ?? $pickText('brand_logo_footer');
    $heroImage = handleFileUpload('hero_image_file', 'profile') ?? $pickText('hero_image');
    $bannerBadgeImage = handleFileUpload('banner_badge_image_file', 'profile') ?? $pickText('banner_badge_image');
    $aboutImage = handleFileUpload('about_image_file', 'profile') ?? $pickText('about_image');
    $contactImage = handleFileUpload('contact_image_file', 'profile') ?? $pickText('contact_image');
    $cvFile = handleFileUpload('cv_file_upload', 'cv', ['pdf']) ?? $pickText('cv_file');

    $sql = 'UPDATE site_profile SET
        site_title = ?,
        brand_logo_header = ?,
        brand_logo_footer = ?,
        hero_title = ?,
        hero_subtitle_roles = ?,
        hero_name = ?,
        hero_bio = ?,
        hero_image = ?,
        years_experience = ?,
        projects_done_value = ?,
        projects_done_label = ?,
        clients_count_value = ?,
        clients_count_label = ?,
        custom_build_value = ?,
        custom_build_label = ?,
        service_tags = ?,
        about_stack_tags = ?,
        hero_tech_chips = ?,
        about_float_icons = ?,
        section_headings = ?,
        highlighted_tag = ?,
        banner_badge_image = ?,
        about_tagline = ?,
        about_title = ?,
        about_description = ?,
        about_image = ?,
        cv_file = ?,
        contact_tagline = ?,
        contact_heading = ?,
        contact_image = ?,
        location = ?,
        email = ?,
        phone = ?,
        whatsapp_url = ?,
        linkedin_url = ?,
        github_url = ?,
        behance_url = ?,
        footer_copyright = ?
        WHERE id = 1';

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        $pickText('site_title'),
        $brandLogoHeader,
        $brandLogoFooter,
        $pickText('hero_title'),
        $pickText('hero_subtitle_roles'),
        $pickText('hero_name'),
        $pickText('hero_bio'),
        $heroImage,
        $pickText('years_experience'),
        $pickText('projects_done_value'),
        $pickText('projects_done_label'),
        $pickText('clients_count_value'),
        $pickText('clients_count_label'),
        $pickText('custom_build_value'),
        $pickText('custom_build_label'),
        $pickText('service_tags'),
        $pickText('about_stack_tags'),
        $pickText('hero_tech_chips'),
        $pickText('about_float_icons'),
        $pickText('section_headings'),
        $pickText('highlighted_tag'),
        $bannerBadgeImage,
        $pickText('about_tagline'),
        $pickText('about_title'),
        $pickText('about_description'),
        $aboutImage,
        $cvFile,
        $pickText('contact_tagline'),
        $pickText('contact_heading'),
        $contactImage,
        $pickText('location'),
        $pickText('email'),
        $pickText('phone'),
        $pickText('whatsapp_url'),
        $pickText('linkedin_url'),
        $pickText('github_url'),
        $pickText('behance_url'),
        $pickText('footer_copyright'),
    ]);

    jsonResponse(['ok' => true, 'message' => 'Profile updated successfully.']);
} catch (Throwable $e) {
    jsonResponse(['ok' => false, 'message' => 'Failed to update profile.'], 500);
}
