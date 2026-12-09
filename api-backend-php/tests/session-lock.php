<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require $root . '/config/autoload.php';
require $root . '/http/helpers.php';
require $root . '/services/auth.php';
require $root . '/services/logger.php';
require $root . '/services/academics.php';

if (!in_array('sqlite', PDO::getAvailableDrivers(), true)) {
    throw new RuntimeException('Session lock tests require PDO_SQLITE.');
}

// 1. Verify route registration for both lock and unlock endpoints
$dispatcher = FastRoute\simpleDispatcher(static function (FastRoute\RouteCollector $routeCollector): void {
    $register = require dirname(__DIR__) . '/api/routes.php';
    $register($routeCollector);
});

foreach (['/api/v1/sessions/7/lock', '/api/v1/sessions/7/unlock'] as $uri) {
    $routeInfo = $dispatcher->dispatch('POST', $uri);
    if ($routeInfo[0] !== FastRoute\Dispatcher::FOUND) {
        throw new RuntimeException("Route not matched: POST {$uri}");
    }
}

// 2. Verify lock/unlock state transitions and activity log entries
$pdo = new PDO('sqlite::memory:', null, null, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
$database = new Medoo\Medoo(['pdo' => $pdo, 'type' => 'sqlite', 'database' => ':memory:']);
$pdo->exec('CREATE TABLE addresses (id INTEGER PRIMARY KEY AUTOINCREMENT, address_line_1 TEXT, address_line_2 TEXT, taluk TEXT, village TEXT, city TEXT, district TEXT, state TEXT, postal_code TEXT, country TEXT)');
$pdo->exec('CREATE TABLE programs (id INTEGER PRIMARY KEY AUTOINCREMENT, program_name TEXT, program_type TEXT, description TEXT, age_group TEXT, fee_amount REAL, status TEXT)');
$pdo->exec('CREATE TABLE member_profiles (id INTEGER PRIMARY KEY AUTOINCREMENT, first_name TEXT, middle_name TEXT, last_name TEXT, email TEXT, mobile TEXT, gender TEXT, date_of_birth TEXT, photo_url TEXT, blood_group TEXT, status TEXT)');
$pdo->exec('CREATE TABLE trainers (id INTEGER PRIMARY KEY AUTOINCREMENT, profile_id INTEGER, trainer_code TEXT, specialization TEXT, experience_years INTEGER, bio TEXT, joined_at TEXT, address_id INTEGER, status TEXT)');
$pdo->exec('CREATE TABLE student_batches (id INTEGER PRIMARY KEY AUTOINCREMENT, program_id INTEGER, batch_name TEXT, schedule_type TEXT, capacity INTEGER, trainer_id INTEGER, start_date TEXT, end_date TEXT, schedule_days TEXT, start_time TEXT, end_time TEXT, status TEXT)');
$pdo->exec('CREATE TABLE batch_sessions (id INTEGER PRIMARY KEY AUTOINCREMENT, batch_id INTEGER, session_number INTEGER, session_title TEXT, session_date TEXT, start_time TEXT, end_time TEXT, duration_hours REAL, session_type TEXT, status TEXT, trainer_id INTEGER, topics_covered TEXT, homework TEXT, notes TEXT, attendance_locked INTEGER)');
$pdo->exec('CREATE TABLE activity_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, actor_member_id INTEGER, action TEXT, entity_type TEXT, entity_id INTEGER, old_values TEXT, new_values TEXT, ip_address TEXT, user_agent TEXT, created_at TEXT)');

$pdo->exec("INSERT INTO programs (id, program_name, program_type, status) VALUES (1, 'Yoga', 'class', 'active')");
$pdo->exec("INSERT INTO member_profiles (id, first_name, last_name, status) VALUES (1, 'Asha', 'Rao', 'active')");
$pdo->exec("INSERT INTO trainers (id, profile_id, trainer_code, status) VALUES (1, 1, 'TRN-1', 'active')");
$pdo->exec("INSERT INTO student_batches (id, program_id, batch_name, schedule_type, trainer_id, status) VALUES (1, 1, 'Morning', 'flexible', 1, 'active')");
$pdo->exec("INSERT INTO batch_sessions (id, batch_id, session_date, session_type, status, trainer_id, attendance_locked) VALUES (1, 1, '2026-12-08', 'regular', 'scheduled', 1, 0)");

$jwt = ['profile_id' => 1, 'portal' => 'admin', 'user_type' => 'admin', 'roles' => ['admin_super']];

// Unlocking an unlocked session fails with NOT_LOCKED
try {
    setSessionAttendanceLock($database, $jwt, 1, false);
    throw new RuntimeException('Unlocking an already unlocked session must fail.');
} catch (KcdfAcademicsException $e) {
    if ($e->errorCode !== 'NOT_LOCKED') {
        throw new RuntimeException('Expected NOT_LOCKED, got ' . $e->errorCode);
    }
}

// Locking sets attendance_locked = true
$locked = setSessionAttendanceLock($database, $jwt, 1, true);
if ($locked['attendance_locked'] !== true) {
    throw new RuntimeException('Locking must set attendance_locked to true.');
}

// Locking again fails with ALREADY_LOCKED
try {
    setSessionAttendanceLock($database, $jwt, 1, true);
    throw new RuntimeException('Locking an already locked session must fail.');
} catch (KcdfAcademicsException $e) {
    if ($e->errorCode !== 'ALREADY_LOCKED') {
        throw new RuntimeException('Expected ALREADY_LOCKED, got ' . $e->errorCode);
    }
}

// Unlocking sets attendance_locked = false
$unlocked = setSessionAttendanceLock($database, $jwt, 1, false);
if ($unlocked['attendance_locked'] !== false) {
    throw new RuntimeException('Unlocking must set attendance_locked to false.');
}

$actions = $database->select('activity_logs', 'action', ['ORDER' => ['id' => 'ASC']]);
if ($actions !== ['lock', 'unlock']) {
    throw new RuntimeException('Expected lock and unlock activity logs.');
}

echo "Session lock/unlock tests passed.\n";
