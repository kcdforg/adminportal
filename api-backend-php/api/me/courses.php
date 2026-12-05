<?php

declare(strict_types=1);

require_once dirname(__DIR__, 2) . '/services/family-courses.php';
$database = $bootstrap['database'];
$jwt = checkAuth();
requirePermission(($jwt['user_type'] ?? null) === 'member');
successResponse(getFamilyCourseEnrollments($database, getUserId($jwt)));
