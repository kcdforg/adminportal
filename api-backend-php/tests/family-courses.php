<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require $root . '/config/autoload.php';
require $root . '/services/family-courses.php';

if (!in_array('sqlite', PDO::getAvailableDrivers(), true)) {
    throw new RuntimeException('Family course checks require PDO_SQLITE.');
}

$pdo = new PDO('sqlite::memory:', null, null, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
$database = new Medoo\Medoo(['pdo' => $pdo, 'type' => 'sqlite', 'database' => ':memory:']);
$pdo->exec('CREATE TABLE family_members (family_id INTEGER, profile_id INTEGER, status TEXT)');
$pdo->exec('CREATE TABLE member_profiles (id INTEGER, first_name TEXT, last_name TEXT)');
$pdo->exec('CREATE TABLE programs (id INTEGER, program_name TEXT, program_type TEXT)');
$pdo->exec('CREATE TABLE student_batches (id INTEGER, program_id INTEGER, batch_name TEXT, schedule_type TEXT, start_date TEXT, end_date TEXT, schedule_days TEXT, start_time TEXT, end_time TEXT, status TEXT)');
$pdo->exec('CREATE TABLE enrollments (id INTEGER, family_id INTEGER, member_id INTEGER, batch_id INTEGER, status TEXT, enrolled_at TEXT)');
$pdo->exec('CREATE TABLE batch_sessions (id INTEGER, batch_id INTEGER, session_number INTEGER, session_title TEXT, session_date TEXT, start_time TEXT, end_time TEXT, status TEXT)');
$pdo->exec('CREATE TABLE attendance (batch_session_id INTEGER, member_id INTEGER, attendance_status TEXT)');
$pdo->exec("INSERT INTO family_members VALUES (1, 1, 'active'), (1, 2, 'active'), (1, 3, 'removed'), (1, 5, 'active'), (2, 4, 'active')");
$pdo->exec("INSERT INTO member_profiles VALUES (1, 'Father', 'Parent'), (2, 'First', 'Student'), (3, 'Removed', 'Student'), (4, 'Other', 'Family'), (5, 'Mother', 'Parent')");
$pdo->exec("INSERT INTO programs VALUES (10, 'Dance', 'class')");
$pdo->exec("INSERT INTO student_batches VALUES (20, 10, 'Morning', 'flexible', '2026-01-01', NULL, NULL, NULL, NULL, 'active'), (21, 10, 'Evening', 'fixed', NULL, NULL, 'Mon, Wed', '18:00', '19:00', 'upcoming')");
$pdo->exec("INSERT INTO enrollments VALUES (100, 1, 2, 20, 'active', '2026-01-01'), (101, 1, 2, 21, 'pending', '2026-01-02'), (102, 1, 3, 20, 'active', '2026-01-03'), (103, 2, 4, 20, 'active', '2026-01-04'), (104, 1, 2, 20, 'cancelled', '2026-01-05')");
$pdo->exec("INSERT INTO batch_sessions VALUES (1, 20, 1, 'First', '2026-01-01', '10:00', '11:00', 'completed'), (2, 20, 2, 'Second', '2026-01-02', '10:00', '11:00', 'completed'), (3, 20, 3, 'Future', '2026-01-03', '10:00', '11:00', 'scheduled'), (4, 21, 1, 'Other', '2026-01-04', '10:00', '11:00', 'completed')");
$pdo->exec("INSERT INTO attendance VALUES (1, 2, 'late'), (1, 4, 'absent')");

if (isset($argv[1])) {
    require $root . '/http/helpers.php';
    function checkAuth(): array { return $GLOBALS['testJwt']; }
    function getUserId(array $jwt): int { return $jwt['profile_id']; }
    function requirePermission(bool $allowed): void
    {
        if (!$allowed) errorResponse('FORBIDDEN', 'Forbidden', 403);
    }

    $scenario = $argv[1];
    $profileId = match ($scenario) {
        'removed' => 3,
        'spouse' => 5,
        default => 1,
    };
    $GLOBALS['testJwt'] = ['user_type' => $scenario === 'admin' ? 'admin' : 'member', 'profile_id' => $profileId];
    $bootstrap = ['database' => $database];
    $routeParams = ['id' => 20];
    $_GET['student_id'] = $scenario === 'other-family' ? 4 : 2;
    if (in_array($scenario, ['sessions-completed', 'sessions-scheduled', 'sessions-all', 'sessions-invalid'], true)) {
        $_GET['status'] = str_replace('sessions-', '', $scenario);
    }
    http_response_code(200);
    register_shutdown_function(static function (): void {
        fwrite(STDERR, (string) http_response_code());
    });
    require $root . '/api/me/' . ($scenario === 'courses' || $scenario === 'admin' ? 'courses.php' : 'batch-sessions.php');
    exit;
}

$request = static function (string $scenario): array {
    $process = proc_open([PHP_BINARY, __FILE__, $scenario], [
        0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w'],
    ], $pipes);
    if (!is_resource($process)) throw new RuntimeException('Could not start endpoint test.');
    fclose($pipes[0]);
    $body = stream_get_contents($pipes[1]);
    $status = stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    $exitCode = proc_close($process);
    if ($exitCode !== 0 || !is_string($body) || !is_string($status)) {
        throw new RuntimeException('Endpoint test failed: ' . $status);
    }
    return [(int) $status, json_decode($body, true, 512, JSON_THROW_ON_ERROR)];
};

[$status, $response] = $request('courses');
if ($status !== 200 || count($response['data'] ?? []) !== 2) {
    throw new RuntimeException('Course endpoint must return eligible family enrollments.');
}
[$status, $response] = $request('sessions');
if ($status !== 200 || array_column($response['data'] ?? [], 'id') !== [3, 2, 1]) {
    throw new RuntimeException('Class endpoint must return all batch classes by default.');
}
[$status, $response] = $request('spouse');
if ($status !== 200 || array_column($response['data'] ?? [], 'id') !== [3, 2, 1]) {
    throw new RuntimeException('Spouse in same family must see the child classes.');
}
[$status, $response] = $request('sessions-all');
if ($status !== 200 || array_column($response['data'] ?? [], 'id') !== [3, 2, 1]) {
    throw new RuntimeException('Class endpoint status=all must return all classes.');
}
[$status, $response] = $request('sessions-completed');
if ($status !== 200 || array_column($response['data'] ?? [], 'id') !== [2, 1]) {
    throw new RuntimeException('Class endpoint status=completed must return only completed classes.');
}
[$status, $response] = $request('sessions-scheduled');
if ($status !== 200 || array_column($response['data'] ?? [], 'id') !== [3]) {
    throw new RuntimeException('Class endpoint status=scheduled must return only scheduled classes.');
}
[$status, $response] = $request('sessions-invalid');
if ($status !== 422 || ($response['error']['code'] ?? null) !== 'VALIDATION_FAILED') {
    throw new RuntimeException('Class endpoint must reject invalid status filter with 422.');
}
foreach (['other-family', 'removed', 'admin'] as $scenario) {
    [$status, $response] = $request($scenario);
    if ($status !== 403 || ($response['error']['code'] ?? null) !== 'FORBIDDEN') {
        throw new RuntimeException("Endpoint must deny unauthorized scenario: {$scenario}");
    }
}

$courses = getFamilyCourseEnrollments($database, 1);
if (array_column($courses, 'id') !== [101, 100]
    || $courses[0]['batch']['program']['program_name'] !== 'Dance'
    || $courses[0]['batch']['schedule_type'] !== 'fixed'
    || $courses[0]['batch']['status'] !== 'upcoming'
    || $courses[0]['batch']['schedule_days'] !== 'Mon, Wed'
    || $courses[1]['batch']['schedule_type'] !== 'flexible'
    || $courses[0]['member']['first_name'] !== 'First') {
    throw new RuntimeException('Family course list must contain only eligible enrollments with their course, batch and student.');
}
if (count(getFamilyCourseEnrollments($database, 2)) !== 2
    || count(getFamilyCourseEnrollments($database, 5)) !== 2
    || getFamilyCourseEnrollments($database, 3) !== []
    || canViewFamilyCourse($database, 1, 4, 20)
    || canViewFamilyCourse($database, 1, 3, 20)
    || !canViewFamilyCourse($database, 1, 2, 20)
    || !canViewFamilyCourse($database, 5, 2, 20)
    || canViewFamilyCourse($database, 4, 2, 20)) {
    throw new RuntimeException('Family course access must enforce current membership and enrollment.');
}
$allSessions = getFamilyCourseSessions($database, 2, 20);
if (array_column($allSessions, 'id') !== [3, 2, 1]) {
    throw new RuntimeException('Default session list must include all statuses newest first.');
}
$sessions = getFamilyCourseSessions($database, 2, 20, ['completed']);
if (array_column($sessions, 'id') !== [2, 1]
    || $sessions[0]['attendance_status'] !== null
    || $sessions[1]['attendance_status'] !== 'late') {
    throw new RuntimeException('Filtered classes must be batch-scoped, newest first and show only the selected student attendance.');
}
echo "Family course checks passed.\n";
