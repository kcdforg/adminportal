<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require $root . '/config/autoload.php';
require $root . '/http/helpers.php';
require $root . '/services/auth.php';
require $root . '/services/logger.php';
require $root . '/services/academics.php';

if (!in_array('sqlite', PDO::getAvailableDrivers(), true)) {
    throw new RuntimeException('Session duration tests require PDO_SQLITE.');
}

// 1. validateSession & computeSessionEndTime checks
if (validateSession([
    'session_date' => '2026-12-10',
    'session_type' => 'regular',
    'start_time' => '09:00',
    'duration_hours' => 1.5,
], 'create') !== []) {
    throw new RuntimeException('Session with start_time and duration_hours must pass validation.');
}

if (validateSession([
    'session_date' => '2026-12-10',
    'session_type' => 'regular',
    'start_time' => '09:00',
], 'create') !== []) {
    throw new RuntimeException('Session with start_time only must pass validation.');
}

foreach ([0, -1, 24.5, '1.234', 'abc'] as $badHours) {
    $errors = validateSession([
        'session_date' => '2026-12-10',
        'session_type' => 'regular',
        'start_time' => '09:00',
        'duration_hours' => $badHours,
    ], 'create');
    if (!isset($errors['duration_hours'])) {
        throw new RuntimeException('Invalid duration_hours should be rejected: ' . var_export($badHours, true));
    }
}

if (computeSessionEndTime('09:00', 1.5) !== '10:30') {
    throw new RuntimeException('09:00 + 1.5h must compute 10:30.');
}
if (computeSessionEndTime('09:15:00', 0.5) !== '09:45') {
    throw new RuntimeException('09:15:00 + 0.5h must compute 09:45.');
}
if (computeSessionEndTime('23:00', 2.0) !== null) {
    throw new RuntimeException('Midnight-crossing duration must return null.');
}

// 2. Database & getSession normalization check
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
$pdo->exec("INSERT INTO programs (id, program_name, program_type, status) VALUES (1, 'Yoga', 'class', 'active')");
$pdo->exec("INSERT INTO member_profiles (id, first_name, last_name, status) VALUES (1, 'Asha', 'Rao', 'active')");
$pdo->exec("INSERT INTO trainers (id, profile_id, trainer_code, status) VALUES (1, 1, 'TRN-1', 'active')");
$pdo->exec("INSERT INTO student_batches (id, program_id, batch_name, schedule_type, trainer_id, status) VALUES (1, 1, 'Morning', 'flexible', 1, 'active')");

$computedEnd = computeSessionEndTime('09:30', 1.5);
$database->insert('batch_sessions', [
    'batch_id' => 1,
    'session_date' => '2026-12-10',
    'start_time' => '09:30',
    'end_time' => $computedEnd,
    'duration_hours' => 1.5,
    'session_type' => 'regular',
    'status' => 'scheduled',
    'trainer_id' => 1,
    'attendance_locked' => 0,
]);
$session = getSession($database, (int) $database->id());
if ($session === null || $session['end_time'] !== '11:00' || $session['duration_hours'] !== 1.5) {
    throw new RuntimeException('getSession must return computed end_time and float duration_hours.');
}

echo "Session duration tests passed.\n";
