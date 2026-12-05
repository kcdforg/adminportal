<?php

declare(strict_types=1);

require_once dirname(__DIR__, 2) . '/services/family-courses.php';
$batchId = (int) ($routeParams['id'] ?? 0);
$database = $bootstrap['database'];
$jwt = checkAuth();
$studentId = (int) ($_GET['student_id'] ?? 0);

requirePermission(($jwt['user_type'] ?? null) === 'member');
if ($studentId <= 0 || !canViewFamilyCourse($database, getUserId($jwt), $studentId, $batchId)) {
    errorResponse('FORBIDDEN', 'This student is not enrolled in the batch for your family.', 403);
}
successResponse(getFamilyCourseSessions($database, $studentId, $batchId));
