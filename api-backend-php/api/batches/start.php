<?php

declare(strict_types=1);

require_once dirname(__DIR__, 2) . '/services/academics.php';
$id = (int) ($routeParams['id'] ?? 0);
$database = $bootstrap['database'];
$jwt = checkAuth();
requirePermission(hasElevatedAccess($jwt));
$old = getBatch($database, $id, false);
if ($old === null) {
    errorResponse('NOT_FOUND', 'Batch not found.', 404);
}
if (($old['status'] ?? null) !== 'upcoming') {
    errorResponse('INVALID_STATUS_TRANSITION', 'Only upcoming batches can be started.', 422);
}
$body = getJsonBody();
$errors = [];
if (!empty($body['start_date'])) {
    validateDate($errors, 'start_date', $body['start_date'], 'The start_date must be a valid date (YYYY-MM-DD).');
}
validateOrFail($errors);

$startDate = !empty($body['start_date'])
    ? (string) $body['start_date']
    : (!empty($old['start_date']) ? (string) $old['start_date'] : date('Y-m-d'));

if (!empty($old['end_date']) && $old['end_date'] < $startDate) {
    errorResponse('VALIDATION_FAILED', 'Validation failed', 422, [
        'start_date' => ['The start_date must be on or before the batch end_date.'],
    ]);
}

$database->update('student_batches', [
    'status' => 'active',
    'start_date' => $startDate,
], ['id' => $id]);
$batch = getBatch($database, $id);
logActivity($database, $jwt, 'update', 'student_batches', $id, $old, $batch);
successResponse($batch, 'Batch started successfully.');
