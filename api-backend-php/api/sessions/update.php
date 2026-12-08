<?php

declare(strict_types=1);

require_once dirname(__DIR__, 2) . '/services/academics.php';
$id = (int) ($routeParams['id'] ?? 0);
$database = $bootstrap['database'];
$jwt = checkAuth();

$old = getSession($database, $id);
if ($old === null) {
        errorResponse('NOT_FOUND', 'Session not found.', 404);
    }

requirePermission(canAccessSession($database, $jwt, $old, $old['batch'], 'edit'));
$body = getJsonBody();
validateOrFail(validateSession($body, 'update'));

$allowed = hasElevatedAccess($jwt)
    ? ['session_number', 'session_title', 'session_date', 'start_time', 'end_time', 'duration_hours', 'session_type', 'status', 'trainer_id', 'topics_covered', 'homework', 'notes']
    : ['topics_covered', 'homework', 'notes'];

$update = array_intersect_key($body, array_flip($allowed));
foreach (['session_number', 'trainer_id'] as $field) {
    if (array_key_exists($field, $update) && $update[$field] !== null && $update[$field] !== '') {
        $update[$field] = (int) $update[$field];
    } elseif (array_key_exists($field, $update)) {
        $update[$field] = null;
    }
}
foreach (['start_time', 'end_time', 'duration_hours'] as $field) {
    if (array_key_exists($field, $update) && $update[$field] === '') {
        $update[$field] = null;
    }
}
if (array_key_exists('duration_hours', $update) && $update['duration_hours'] !== null) {
    $update['duration_hours'] = round((float) $update['duration_hours'], 2);
}
if (hasElevatedAccess($jwt)
    && !array_key_exists('end_time', $update)
    && (array_key_exists('start_time', $update) || array_key_exists('duration_hours', $update))) {
    $effectiveStart = array_key_exists('start_time', $update) ? $update['start_time'] : ($old['start_time'] ?? null);
    $effectiveHours = array_key_exists('duration_hours', $update) ? $update['duration_hours'] : ($old['duration_hours'] ?? null);
    if ($effectiveStart !== null && $effectiveHours !== null) {
        $update['end_time'] = computeSessionEndTime((string) $effectiveStart, (float) $effectiveHours);
    } elseif (array_key_exists('duration_hours', $update) && $update['duration_hours'] === null) {
        $update['end_time'] = null;
    }
}
$effectiveStart = array_key_exists('start_time', $update) ? $update['start_time'] : ($old['start_time'] ?? null);
$effectiveEnd = array_key_exists('end_time', $update) ? $update['end_time'] : ($old['end_time'] ?? null);
if (!empty($effectiveStart) && !empty($effectiveEnd) && substr((string) $effectiveEnd, 0, 5) <= substr((string) $effectiveStart, 0, 5)) {
    errorResponse('VALIDATION_FAILED', 'Validation failed', 422, [
        'end_time' => ['The end_time must be after the start_time.'],
    ]);
}

if ($update !== []) {
        $database->update('batch_sessions', $update, ['id' => $id]);
    }

$session = getSession($database, $id);
logActivity($database, $jwt, 'update', 'batch_sessions', $id, $old, $session);
successResponse($session, 'Session updated successfully.');

