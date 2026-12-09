<?php

declare(strict_types=1);

require_once dirname(__DIR__, 2) . '/services/academics.php';
$id = (int) ($routeParams['id'] ?? 0);
$database = $bootstrap['database'];
$jwt = checkAuth();
requirePermission(hasElevatedAccess($jwt));
try {
    $session = setSessionAttendanceLock($database, $jwt, $id, false);
} catch (KcdfAcademicsException $exception) {
    handleAcademicsError($exception);
}
successResponse($session, 'Session attendance unlocked.');
