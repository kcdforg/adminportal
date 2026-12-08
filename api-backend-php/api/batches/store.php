<?php

declare(strict_types=1);

require_once dirname(__DIR__, 2) . '/services/academics.php';
$database = $bootstrap['database'];
$jwt = checkAuth();
requirePermission(hasElevatedAccess($jwt));
$body = getJsonBody();
validateOrFail(validateBatch($body, 'create'));
$programId = (int) $body['program_id'];
if (!recordExists($database, 'programs', ['id' => $programId])) errorResponse('NOT_FOUND', 'Program not found.', 404);
if (!recordExists($database, 'trainers', ['id' => (int) $body['trainer_id']])) errorResponse('NOT_FOUND', 'Trainer not found.', 404);
$database->insert('student_batches', [
    'program_id' => $programId,
    'batch_name' => $body['batch_name'],
    'schedule_type' => !empty($body['schedule_type']) ? $body['schedule_type'] : 'flexible',
    'capacity' => isset($body['capacity']) && $body['capacity'] !== '' ? (int) $body['capacity'] : null,
    'trainer_id' => (int) $body['trainer_id'],
    'start_date' => !empty($body['start_date']) ? $body['start_date'] : null,
    'end_date' => !empty($body['end_date']) ? $body['end_date'] : null,
    'schedule_days' => !empty($body['schedule_days']) ? $body['schedule_days'] : null,
    'start_time' => !empty($body['start_time']) ? $body['start_time'] : null,
    'end_time' => !empty($body['end_time']) ? $body['end_time'] : null,
    'status' => $body['status'] ?? 'upcoming',
]);
$id = (int) $database->id();
$batch = getBatch($database, $id);
logActivity($database, $jwt, 'create', 'student_batches', $id, null, $batch);
successResponse($batch, 'Batch created successfully.', 201);
