<?php

declare(strict_types=1);

require_once dirname(__DIR__, 2) . '/services/academics.php';
$id = (int) ($routeParams['id'] ?? 0);
$database = $bootstrap['database'];
$jwt = checkAuth();
requirePermission(hasElevatedAccess($jwt));
$old = getBatch($database, $id, false);
if ($old === null) errorResponse('NOT_FOUND', 'Batch not found.', 404);
$body = getJsonBody();
validateOrFail(validateBatch($body, 'update'));
if (!empty($body['trainer_id']) && !recordExists($database, 'trainers', ['id' => (int) $body['trainer_id']])) errorResponse('NOT_FOUND', 'Trainer not found.', 404);
$update = array_intersect_key($body, array_flip([
    'batch_name', 'schedule_type', 'capacity', 'trainer_id', 'start_date', 'end_date', 'schedule_days', 'start_time', 'end_time', 'status',
]));
foreach (['start_date', 'end_date', 'schedule_days', 'start_time', 'end_time'] as $field) {
    if (array_key_exists($field, $update) && $update[$field] === '') $update[$field] = null;
}
if (array_key_exists('capacity', $update) && $update['capacity'] !== null && $update['capacity'] !== '') $update['capacity'] = (int) $update['capacity'];
elseif (array_key_exists('capacity', $update)) $update['capacity'] = null;
if (array_key_exists('trainer_id', $update)) $update['trainer_id'] = (int) $update['trainer_id'];
$effectiveStart = array_key_exists('start_date', $update) ? $update['start_date'] : ($old['start_date'] ?? null);
$effectiveEnd = array_key_exists('end_date', $update) ? $update['end_date'] : ($old['end_date'] ?? null);
if (!empty($effectiveStart) && !empty($effectiveEnd) && $effectiveEnd < $effectiveStart) {
    errorResponse('VALIDATION_FAILED', 'Validation failed', 422, [
        'end_date' => ['The end_date must be on or after the start_date.'],
    ]);
}
if ($update !== []) $database->update('student_batches', $update, ['id' => $id]);
$batch = getBatch($database, $id);
logActivity($database, $jwt, 'update', 'student_batches', $id, $old, $batch);
successResponse($batch, 'Batch updated successfully.');
