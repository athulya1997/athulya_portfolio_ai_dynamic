<?php
declare(strict_types=1);

require_once __DIR__ . '/../_bootstrap.php';

requireAdmin();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['ok' => false, 'message' => 'Method not allowed.'], 405);
}

$input = getRequestData();
$resource = trim((string) ($input['resource'] ?? ''));
$action = trim((string) ($input['action'] ?? 'save'));
$id = isset($input['id']) && $input['id'] !== '' ? (int) $input['id'] : 0;

$tableMap = [
    'skills' => 'skills',
    'technical_arsenal' => 'technical_arsenal',
    'experiences' => 'experiences',
    'latest_works' => 'latest_works',
    'mobile_apps' => 'mobile_apps',
    'freelance_works' => 'freelance_works',
    'clients' => 'clients',
    'messages' => 'contact_messages',
];

if (!isset($tableMap[$resource])) {
    jsonResponse(['ok' => false, 'message' => 'Invalid resource.'], 422);
}

$table = $tableMap[$resource];

try {
    $pdo = getDB();
    ensureMobileAppsTable($pdo);
    ensureLatestWorksSourceColumn($pdo);
    ensureTechnicalArsenalTable($pdo);
    ensureProjectDetailsColumns($pdo);

    if ($action === 'delete') {
        if ($id <= 0) {
            jsonResponse(['ok' => false, 'message' => 'Valid record ID is required.'], 422);
        }
        $stmt = $pdo->prepare("DELETE FROM {$table} WHERE id = ?");
        $stmt->execute([$id]);
        jsonResponse(['ok' => true, 'message' => 'Deleted successfully.']);
    }

    if ($action === 'toggle' && $resource !== 'messages') {
        if ($id <= 0) {
            jsonResponse(['ok' => false, 'message' => 'Valid record ID is required.'], 422);
        }
        $stmt = $pdo->prepare("UPDATE {$table} SET is_active = IF(is_active = 1, 0, 1) WHERE id = ?");
        $stmt->execute([$id]);
        jsonResponse(['ok' => true, 'message' => 'Visibility updated.']);
    }

    if ($resource === 'messages' && $action === 'mark_read') {
        if ($id <= 0) {
            jsonResponse(['ok' => false, 'message' => 'Valid message ID is required.'], 422);
        }
        $isRead = !empty($input['is_read']) ? 1 : 0;
        $stmt = $pdo->prepare('UPDATE contact_messages SET is_read = ? WHERE id = ?');
        $stmt->execute([$isRead, $id]);
        jsonResponse(['ok' => true, 'message' => 'Message status updated.']);
    }

    if ($action === 'reorder' && $resource !== 'messages') {
        $orderedIds = $input['ordered_ids'] ?? [];
        if (is_string($orderedIds)) {
            $decodedIds = json_decode($orderedIds, true);
            $orderedIds = is_array($decodedIds) ? $decodedIds : [];
        }
        if (!is_array($orderedIds) || count($orderedIds) === 0) {
            jsonResponse(['ok' => false, 'message' => 'Ordered IDs list is required.'], 422);
        }

        $pdo->beginTransaction();
        $stmt = $pdo->prepare("UPDATE {$table} SET sort_order = ? WHERE id = ?");
        $pos = 1;
        foreach ($orderedIds as $rawId) {
            $itemId = (int) $rawId;
            if ($itemId > 0) {
                $stmt->execute([$pos++, $itemId]);
            }
        }
        $pdo->commit();
        jsonResponse(['ok' => true, 'message' => 'Display order updated.']);
    }

    if ($action !== 'save') {
        jsonResponse(['ok' => false, 'message' => 'Invalid action.'], 422);
    }

    $isActive = array_key_exists('is_active', $input) ? ((int) $input['is_active'] ? 1 : 0) : 1;
    $sortOrder = isset($input['sort_order']) && $input['sort_order'] !== '' ? (int) $input['sort_order'] : 0;

    switch ($resource) {
        case 'skills': {
            $name = trim((string) ($input['name'] ?? ''));
            $percentage = max(0, min(100, (int) ($input['percentage'] ?? 80)));
            $uploadedIcon = handleFileUpload('image_file', 'skills');
            $iconPath = $uploadedIcon ?? trim((string) ($input['icon_path'] ?? ''));

            if ($name === '') {
                jsonResponse(['ok' => false, 'message' => 'Skill name is required.'], 422);
            }

            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE skills SET name = ?, percentage = ?, icon_path = ?, sort_order = ?, is_active = ? WHERE id = ?');
                $stmt->execute([$name, $percentage, $iconPath, $sortOrder, $isActive, $id]);
            } else {
                if ($sortOrder === 0) {
                    $sortOrder = (int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) + 1 FROM skills')->fetchColumn();
                }
                $stmt = $pdo->prepare('INSERT INTO skills (name, percentage, icon_path, sort_order, is_active) VALUES (?, ?, ?, ?, ?)');
                $stmt->execute([$name, $percentage, $iconPath, $sortOrder, $isActive]);
                $id = (int) $pdo->lastInsertId();
            }
            jsonResponse(['ok' => true, 'id' => $id, 'message' => 'Skill saved successfully.']);
        }

        case 'technical_arsenal': {
            $title = trim((string) ($input['title'] ?? ''));
            $icon = trim((string) ($input['icon'] ?? 'fa-solid fa-layer-group'));
            if ($icon === '') {
                $icon = 'fa-solid fa-layer-group';
            }
            $items = trim((string) ($input['items'] ?? ''));

            if ($title === '' || $items === '') {
                jsonResponse(['ok' => false, 'message' => 'Category box title and technologies list are required.'], 422);
            }

            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE technical_arsenal SET title = ?, icon = ?, items = ?, sort_order = ?, is_active = ? WHERE id = ?');
                $stmt->execute([$title, $icon, $items, $sortOrder, $isActive, $id]);
            } else {
                if ($sortOrder === 0) {
                    $sortOrder = (int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) + 1 FROM technical_arsenal')->fetchColumn();
                }
                $stmt = $pdo->prepare('INSERT INTO technical_arsenal (title, icon, items, sort_order, is_active) VALUES (?, ?, ?, ?, ?)');
                $stmt->execute([$title, $icon, $items, $sortOrder, $isActive]);
                $id = (int) $pdo->lastInsertId();
            }
            jsonResponse(['ok' => true, 'id' => $id, 'message' => 'Technical Arsenal box saved successfully.']);
        }

        case 'experiences': {
            $kind = ($input['kind'] ?? 'work') === 'education' ? 'education' : 'work';
            $period = trim((string) ($input['period'] ?? ''));
            $title = trim((string) ($input['title'] ?? ''));
            $organization = trim((string) ($input['organization'] ?? ''));
            $description = trim((string) ($input['description'] ?? ''));

            if ($period === '' || $title === '' || $organization === '') {
                jsonResponse(['ok' => false, 'message' => 'Period, title, and organization are required.'], 422);
            }

            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE experiences SET kind = ?, period = ?, title = ?, organization = ?, description = ?, sort_order = ?, is_active = ? WHERE id = ?');
                $stmt->execute([$kind, $period, $title, $organization, $description, $sortOrder, $isActive, $id]);
            } else {
                if ($sortOrder === 0) {
                    $sortOrder = (int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) + 1 FROM experiences')->fetchColumn();
                }
                $stmt = $pdo->prepare('INSERT INTO experiences (kind, period, title, organization, description, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)');
                $stmt->execute([$kind, $period, $title, $organization, $description, $sortOrder, $isActive]);
                $id = (int) $pdo->lastInsertId();
            }
            jsonResponse(['ok' => true, 'id' => $id, 'message' => 'Experience saved successfully.']);
        }

        case 'latest_works': {
            $title = trim((string) ($input['title'] ?? ''));
            $category = trim((string) ($input['category'] ?? 'Web Development'));
            $description = trim((string) ($input['description'] ?? ''));
            $highlights = trim((string) ($input['highlights'] ?? ''));
            $techStack = trim((string) ($input['tech_stack'] ?? ''));
            $projectUrl = trim((string) ($input['project_url'] ?? ''));
            $sourceCodeUrl = trim((string) ($input['source_code_url'] ?? ''));
            $adminUrl = trim((string) ($input['admin_url'] ?? ''));
            $uploadedImg = handleFileUpload('image_file', 'works');
            $imagePath = $uploadedImg ?? trim((string) ($input['image_path'] ?? ''));

            if ($title === '' || $imagePath === '') {
                jsonResponse(['ok' => false, 'message' => 'Project title and image are required.'], 422);
            }

            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE latest_works SET title = ?, category = ?, description = ?, highlights = ?, tech_stack = ?, image_path = ?, project_url = ?, source_code_url = ?, admin_url = ?, sort_order = ?, is_active = ? WHERE id = ?');
                $stmt->execute([$title, $category, $description, $highlights, $techStack, $imagePath, $projectUrl, $sourceCodeUrl, $adminUrl, $sortOrder, $isActive, $id]);
            } else {
                if ($sortOrder === 0) {
                    $sortOrder = (int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) + 1 FROM latest_works')->fetchColumn();
                }
                $stmt = $pdo->prepare('INSERT INTO latest_works (title, category, description, highlights, tech_stack, image_path, project_url, source_code_url, admin_url, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
                $stmt->execute([$title, $category, $description, $highlights, $techStack, $imagePath, $projectUrl, $sourceCodeUrl, $adminUrl, $sortOrder, $isActive]);
                $id = (int) $pdo->lastInsertId();
            }
            jsonResponse(['ok' => true, 'id' => $id, 'message' => 'Project saved successfully.']);
        }

        case 'mobile_apps': {
            $name = trim((string) ($input['name'] ?? ''));
            $platform = trim((string) ($input['platform'] ?? 'Flutter'));
            if ($platform === '') {
                $platform = 'Flutter';
            }
            $description = trim((string) ($input['description'] ?? ''));
            $highlights = trim((string) ($input['highlights'] ?? ''));
            $techStack = trim((string) ($input['tech_stack'] ?? ''));
            $sourceCodeUrl = trim((string) ($input['source_code_url'] ?? ''));
            $liveUrl = trim((string) ($input['live_url'] ?? ''));
            $adminUrl = trim((string) ($input['admin_url'] ?? ''));
            $uploadedImg = handleFileUpload('image_file', 'mobile-apps');
            $imagePath = $uploadedImg ?? trim((string) ($input['image_path'] ?? ''));

            if ($name === '' || $imagePath === '') {
                jsonResponse(['ok' => false, 'message' => 'App name and image are required.'], 422);
            }

            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE mobile_apps SET name = ?, platform = ?, description = ?, highlights = ?, tech_stack = ?, image_path = ?, source_code_url = ?, live_url = ?, admin_url = ?, sort_order = ?, is_active = ? WHERE id = ?');
                $stmt->execute([$name, $platform, $description, $highlights, $techStack, $imagePath, $sourceCodeUrl, $liveUrl, $adminUrl, $sortOrder, $isActive, $id]);
            } else {
                if ($sortOrder === 0) {
                    $sortOrder = (int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) + 1 FROM mobile_apps')->fetchColumn();
                }
                $stmt = $pdo->prepare('INSERT INTO mobile_apps (name, platform, description, highlights, tech_stack, image_path, source_code_url, live_url, admin_url, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
                $stmt->execute([$name, $platform, $description, $highlights, $techStack, $imagePath, $sourceCodeUrl, $liveUrl, $adminUrl, $sortOrder, $isActive]);
                $id = (int) $pdo->lastInsertId();
            }
            jsonResponse(['ok' => true, 'id' => $id, 'message' => 'Mobile app saved successfully.']);
        }

        case 'freelance_works': {
            $title = trim((string) ($input['title'] ?? ''));
            $subtitle = trim((string) ($input['subtitle'] ?? ''));
            $description = trim((string) ($input['description'] ?? ''));
            $highlights = trim((string) ($input['highlights'] ?? ''));
            $techStack = trim((string) ($input['tech_stack'] ?? ''));
            $layoutType = ($input['layout_type'] ?? 'carousel') === 'showcase' ? 'showcase' : 'carousel';
            $darkBgWhite = !empty($input['dark_bg_white']) ? 1 : 0;
            $projectUrl = trim((string) ($input['project_url'] ?? ''));
            $sourceCodeUrl = trim((string) ($input['source_code_url'] ?? ''));
            $adminUrl = trim((string) ($input['admin_url'] ?? ''));
            $uploadedImg = handleFileUpload('image_file', 'freelance');
            $imagePath = $uploadedImg ?? trim((string) ($input['image_path'] ?? ''));

            if ($title === '' || $imagePath === '') {
                jsonResponse(['ok' => false, 'message' => 'Title and image are required.'], 422);
            }

            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE freelance_works SET title = ?, subtitle = ?, description = ?, highlights = ?, tech_stack = ?, image_path = ?, layout_type = ?, dark_bg_white = ?, project_url = ?, source_code_url = ?, admin_url = ?, sort_order = ?, is_active = ? WHERE id = ?');
                $stmt->execute([$title, $subtitle, $description, $highlights, $techStack, $imagePath, $layoutType, $darkBgWhite, $projectUrl, $sourceCodeUrl, $adminUrl, $sortOrder, $isActive, $id]);
            } else {
                if ($sortOrder === 0) {
                    $sortOrder = (int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) + 1 FROM freelance_works')->fetchColumn();
                }
                $stmt = $pdo->prepare('INSERT INTO freelance_works (title, subtitle, description, highlights, tech_stack, image_path, layout_type, dark_bg_white, project_url, source_code_url, admin_url, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
                $stmt->execute([$title, $subtitle, $description, $highlights, $techStack, $imagePath, $layoutType, $darkBgWhite, $projectUrl, $sourceCodeUrl, $adminUrl, $sortOrder, $isActive]);
                $id = (int) $pdo->lastInsertId();
            }
            jsonResponse(['ok' => true, 'id' => $id, 'message' => 'Freelance item saved successfully.']);
        }

        case 'clients': {
            $name = trim((string) ($input['name'] ?? ''));
            $websiteUrl = trim((string) ($input['website_url'] ?? ''));
            $uploadedLogo = handleFileUpload('image_file', 'clients');
            $logoPath = $uploadedLogo ?? trim((string) ($input['logo_path'] ?? ''));

            if ($name === '' || $logoPath === '') {
                jsonResponse(['ok' => false, 'message' => 'Client name and logo are required.'], 422);
            }

            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE clients SET name = ?, logo_path = ?, website_url = ?, sort_order = ?, is_active = ? WHERE id = ?');
                $stmt->execute([$name, $logoPath, $websiteUrl, $sortOrder, $isActive, $id]);
            } else {
                if ($sortOrder === 0) {
                    $sortOrder = (int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) + 1 FROM clients')->fetchColumn();
                }
                $stmt = $pdo->prepare('INSERT INTO clients (name, logo_path, website_url, sort_order, is_active) VALUES (?, ?, ?, ?, ?)');
                $stmt->execute([$name, $logoPath, $websiteUrl, $sortOrder, $isActive]);
                $id = (int) $pdo->lastInsertId();
            }
            jsonResponse(['ok' => true, 'id' => $id, 'message' => 'Client saved successfully.']);
        }
    }
} catch (Throwable $e) {
    jsonResponse(['ok' => false, 'message' => 'Database operation failed.'], 500);
}
