<?php
declare(strict_types=1);

require_once __DIR__ . '/../_bootstrap.php';

requireAdmin();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['ok' => false, 'message' => 'Method not allowed.'], 405);
}

$input = getRequestData();

$allowedThemes = [
    'midnight-cyber',
    'arctic-frost',
    'emerald-matrix',
    'sunset-ember',
    'royal-amethyst',
    'crimson-noir',
    'oceanic-abyss',
    'solar-champagne',
    'mint-botanical',
    'rose-quartz',
];

$allowedDesigns = [
    'executive-glass',
    'corporate-slate',
    'swiss-minimal',
    'editorial-magazine',
    'modern-saas',
    'nordic-clean',
    'atelier-luxury',
    'bento-studio',
    'architectural-grid',
    'elevated-card',
];

$allowedLayouts = [
    'asymmetric-modern',
    'reversed-mirror',
    'centered-spotlight',
    'compact-bento',
    'wide-editorial',
    'magazine-masonry',
    'sidebar-timeline',
    'showcase-gallery',
    'minimal-stack',
    'dashboard-grid',
];

$allowedFonts = [
    'preset',
    'inter',
    'poppins',
    'roboto',
    'montserrat',
    'open-sans',
    'lato',
    'dm-sans',
    'jakarta',
    'playfair',
    'ibm-plex',
];

$allowedRadius = ['preset', 'sharp', 'balanced', 'rounded', 'pill'];
$allowedBlur = ['preset', 'none', 'subtle', 'rich'];
$allowedFontScale = ['compact', 'standard', 'editorial'];

$themeId = in_array($input['theme_id'] ?? '', $allowedThemes, true)
    ? (string) $input['theme_id']
    : 'midnight-cyber';

$designId = in_array($input['design_id'] ?? '', $allowedDesigns, true)
    ? (string) $input['design_id']
    : 'executive-glass';

$layoutId = in_array($input['layout_id'] ?? '', $allowedLayouts, true)
    ? (string) $input['layout_id']
    : 'asymmetric-modern';

$fontId = in_array($input['font_id'] ?? '', $allowedFonts, true)
    ? (string) $input['font_id']
    : 'preset';

$allowedSectionLayouts = [
    'header' => ['default', 'floating-pill', 'full-width', 'centered-nav', 'compact'],
    'hero' => ['default', 'split-right', 'split-left', 'centered', 'stacked'],
    'intro' => ['default', 'bento-3col', 'reversed-3col', 'split-2col', 'stacked-1col'],
    'about' => ['default', 'split-right', 'split-left', 'centered-stack', 'compact-2col'],
    'skills' => ['default', 'grid-5col', 'grid-4col', 'grid-3col', 'rows-2col'],
    'technicalArsenal' => ['default', 'grid-3col', 'grid-2col', 'grid-4col', 'stack-1col'],
    'experience' => ['default', 'zigzag', 'left-rail', 'right-rail', 'matrix-2col'],
    'works' => ['default', 'bento-12col', 'grid-3col', 'grid-2col', 'editorial-8-4', 'stack-1col'],
    'mobileApps' => ['default', 'grid-3col', 'grid-2col', 'grid-4col', 'stack-1col'],
    'freelance' => ['default', 'grid-3col', 'grid-2col', 'grid-4col', 'showcase-first'],
    'clients' => ['default', 'grid-6col', 'grid-4col', 'grid-3col', 'grid-2col'],
    'contact' => ['default', 'split-right', 'split-left', 'centered', 'equal-2col'],
    'footer' => ['default', 'standard', 'centered', 'reversed', 'compact'],
];

$rawSectionLayouts = $input['section_layouts'] ?? [];
if (is_string($rawSectionLayouts)) {
    $decodedSections = json_decode($rawSectionLayouts, true);
    $rawSectionLayouts = is_array($decodedSections) ? $decodedSections : [];
}
if (!is_array($rawSectionLayouts)) {
    $rawSectionLayouts = [];
}

$cleanSectionLayouts = [];
foreach ($allowedSectionLayouts as $sectionKey => $validOpts) {
    $val = isset($rawSectionLayouts[$sectionKey]) ? (string) $rawSectionLayouts[$sectionKey] : 'default';
    $cleanSectionLayouts[$sectionKey] = in_array($val, $validOpts, true) ? $val : 'default';
}
$sectionLayoutsJson = json_encode($cleanSectionLayouts, JSON_UNESCAPED_SLASHES);

$customAccent = trim((string) ($input['custom_accent'] ?? ''));
if ($customAccent !== '' && !preg_match('/^#[0-9a-fA-F]{3,6}$/', $customAccent)) {
    $customAccent = '';
}

$radiusScale = in_array($input['radius_scale'] ?? '', $allowedRadius, true)
    ? (string) $input['radius_scale']
    : 'preset';

$blurLevel = in_array($input['blur_level'] ?? '', $allowedBlur, true)
    ? (string) $input['blur_level']
    : 'preset';

$ambientEffects = isset($input['ambient_effects'])
    ? ((int) (bool) $input['ambient_effects'])
    : 1;

$fontScale = in_array($input['font_scale'] ?? '', $allowedFontScale, true)
    ? (string) $input['font_scale']
    : 'standard';

$allowVisitorSwitch = isset($input['allow_visitor_switch'])
    ? ((int) (bool) $input['allow_visitor_switch'])
    : 1;

try {
    $pdo = getDB();
    ensureAppearanceTable($pdo);

    $sql = 'INSERT INTO site_appearance (
        id, theme_id, design_id, layout_id, font_id, section_layouts, custom_accent, radius_scale, blur_level, ambient_effects, font_scale, allow_visitor_switch
    ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
        theme_id = VALUES(theme_id),
        design_id = VALUES(design_id),
        layout_id = VALUES(layout_id),
        font_id = VALUES(font_id),
        section_layouts = VALUES(section_layouts),
        custom_accent = VALUES(custom_accent),
        radius_scale = VALUES(radius_scale),
        blur_level = VALUES(blur_level),
        ambient_effects = VALUES(ambient_effects),
        font_scale = VALUES(font_scale),
        allow_visitor_switch = VALUES(allow_visitor_switch)';

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        $themeId,
        $designId,
        $layoutId,
        $fontId,
        $sectionLayoutsJson,
        $customAccent,
        $radiusScale,
        $blurLevel,
        $ambientEffects,
        $fontScale,
        $allowVisitorSwitch,
    ]);

    $saved = getSiteAppearance($pdo);

    jsonResponse([
        'ok' => true,
        'message' => 'Site theme & design published successfully.',
        'appearance' => $saved,
    ]);
} catch (Throwable $e) {
    jsonResponse(['ok' => false, 'message' => 'Failed to save theme & design settings.'], 500);
}
