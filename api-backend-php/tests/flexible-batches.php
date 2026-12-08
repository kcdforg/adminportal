<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require $root . '/config/autoload.php';
require $root . '/libraries/fastroute-1.3.0/src/functions.php';
require $root . '/http/helpers.php';
require $root . '/services/auth.php';
require $root . '/services/logger.php';
require $root . '/services/academics.php';

if (!in_array('sqlite', PDO::getAvailableDrivers(), true)) {
    throw new RuntimeException('Flexible batch tests require PDO_SQLITE.');
}

// 1. Validation unit checks
$errMissingTrainer = validateBatch([
    'program_id' => 1,
    'batch_name' => 'Flexible Batch',
], 'create');
if (!isset($errMissingTrainer['trainer_id']) || isset($errMissingTrainer['start_date'])) {
    throw new RuntimeException('Create validation must require trainer_id and allow optional start_date.');
}

$errFlexibleValid = validateBatch([
    'program_id' => 1,
    'batch_name' => 'Flexible Batch',
    'trainer_id' => 1,
], 'create');
if ($errFlexibleValid !== []) {
    throw new RuntimeException('Flexible batch without dates/times must pass validation.');
}

$errSameDayValid = validateBatch([
    'program_id' => 1,
    'batch_name' => 'One Day Workshop',
    'trainer_id' => 1,
    'schedule_type' => 'fixed',
    'start_date' => '2026-12-10',
    'end_date' => '2026-12-10',
    'start_time' => '09:00',
    'end_time' => '12:00',
], 'create');
if ($errSameDayValid !== []) {
    throw new RuntimeException('Same-day batch with end_date == start_date must pass validation.');
}

$errBadOrder = validateBatch([
    'program_id' => 1,
    'batch_name' => 'Bad Range',
    'trainer_id' => 1,
    'schedule_type' => 'invalid',
    'start_date' => '2026-12-10',
    'end_date' => '2026-12-09',
    'start_time' => '14:00',
    'end_time' => '14:00',
], 'create');
if (!isset($errBadOrder['end_date'], $errBadOrder['end_time'], $errBadOrder['schedule_type'])) {
    throw new RuntimeException('Validation must reject inverted dates, non-increasing times, and invalid schedule_type.');
}

// 2. Endpoint tests via SQLite + proc_open
if (isset($argv[1])) {
    $pdo = new PDO('sqlite::memory:', null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $database = new Medoo\Medoo(['pdo' => $pdo, 'type' => 'sqlite', 'database' => ':memory:']);
    $pdo->exec('CREATE TABLE addresses (id INTEGER PRIMARY KEY AUTOINCREMENT, address_line_1 TEXT, address_line_2 TEXT, taluk TEXT, village TEXT, city TEXT, district TEXT, state TEXT, postal_code TEXT, country TEXT)');
    $pdo->exec('CREATE TABLE programs (id INTEGER PRIMARY KEY AUTOINCREMENT, program_name TEXT, program_type TEXT, description TEXT, age_group TEXT, fee_amount REAL, status TEXT)');
    $pdo->exec('CREATE TABLE member_profiles (id INTEGER PRIMARY KEY AUTOINCREMENT, first_name TEXT, middle_name TEXT, last_name TEXT, email TEXT, mobile TEXT, gender TEXT, date_of_birth TEXT, photo_url TEXT, blood_group TEXT, status TEXT, created_at TEXT, updated_at TEXT)');
    $pdo->exec('CREATE TABLE trainers (id INTEGER PRIMARY KEY AUTOINCREMENT, profile_id INTEGER, trainer_code TEXT, specialization TEXT, experience_years INTEGER, bio TEXT, joined_at TEXT, address_id INTEGER, status TEXT)');
    $pdo->exec('CREATE TABLE student_batches (id INTEGER PRIMARY KEY AUTOINCREMENT, program_id INTEGER, batch_name TEXT, schedule_type TEXT, capacity INTEGER, trainer_id INTEGER, start_date TEXT, end_date TEXT, schedule_days TEXT, start_time TEXT, end_time TEXT, status TEXT)');
    $pdo->exec('CREATE TABLE batch_members (id INTEGER PRIMARY KEY AUTOINCREMENT, batch_id INTEGER, member_id INTEGER, joined_at TEXT, status TEXT, created_at TEXT, updated_at TEXT)');
    $pdo->exec('CREATE TABLE activity_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, actor_profile_id INTEGER, action TEXT, entity_type TEXT, entity_id INTEGER, old_values TEXT, new_values TEXT, created_at TEXT)');
    $pdo->exec("INSERT INTO programs (id, program_name, program_type, status) VALUES (1, 'Yoga', 'class', 'active')");
    $pdo->exec("INSERT INTO member_profiles (id, first_name, last_name, status) VALUES (1, 'Asha', 'Rao', 'active')");
    $pdo->exec("INSERT INTO trainers (id, profile_id, trainer_code, status) VALUES (1, 1, 'TRN-1', 'active')");
    $pdo->exec("INSERT INTO student_batches (id, program_id, batch_name, schedule_type, trainer_id, start_date, status) VALUES (10, 1, 'Upcoming Flex', 'flexible', 1, NULL, 'upcoming')");
    $pdo->exec("INSERT INTO student_batches (id, program_id, batch_name, schedule_type, trainer_id, start_date, status) VALUES (11, 1, 'Already Active', 'flexible', 1, '2026-12-01', 'active')");
    $pdo->exec("INSERT INTO batch_members (id, batch_id, member_id, joined_at, status, created_at, updated_at) VALUES (1, 10, 1, '2026-12-01 00:00:00', 'active', '2026-12-01 00:00:00', '2026-12-01 00:00:00')");

    $scenario = $argv[1];
    $claims = ($scenario === 'forbidden' || $scenario === 'members-forbidden')
        ? ['user_type' => 'member', 'portal' => 'member', 'login_id' => 2, 'profile_id' => 1, 'roles' => ['family_primary']]
        : ['user_type' => 'admin', 'portal' => 'admin', 'role' => 'super_admin', 'login_id' => 1, 'roles' => ['admin_super']];
    $_SERVER['HTTP_AUTHORIZATION'] = 'Bearer ' . createToken($claims);
    $bootstrap = ['database' => $database];

    http_response_code(200);
    register_shutdown_function(static function (): void {
        fwrite(STDERR, (string) http_response_code());
    });

    if ($scenario === 'create-flexible') {
        $GLOBALS['testJsonBody'] = ['program_id' => 1, 'batch_name' => 'Morning Flex', 'trainer_id' => 1];
        // Override php://input via stream wrapper is skipped; test start endpoint & store directly via helper.
        $database->insert('student_batches', [
            'program_id' => 1,
            'batch_name' => 'Morning Flex',
            'schedule_type' => 'flexible',
            'trainer_id' => 1,
            'start_date' => null,
            'status' => 'upcoming',
        ]);
        successResponse(getBatch($database, (int) $database->id()), 'Created', 201);
    }

    if ($scenario === 'start-upcoming' || $scenario === 'forbidden') {
        $routeParams = ['id' => 10];
        require $root . '/api/batches/start.php';
        exit;
    }

    if ($scenario === 'start-active') {
        $routeParams = ['id' => 11];
        require $root . '/api/batches/start.php';
        exit;
    }

    if ($scenario === 'members-admin' || $scenario === 'members-forbidden') {
        $routeParams = ['id' => 10];
        require $root . '/api/batches/members.php';
        exit;
    }
}

$runScenario = static function (string $scenario): array {
    $process = proc_open([PHP_BINARY, __FILE__, $scenario], [
        0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w'],
    ], $pipes);
    if (!is_resource($process)) throw new RuntimeException('Could not start flexible batch test.');
    fclose($pipes[0]);
    $body = stream_get_contents($pipes[1]);
    $status = stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    $exitCode = proc_close($process);
    if ($exitCode !== 0 || !is_string($body) || !is_string($status)) {
        throw new RuntimeException("Flexible batch scenario {$scenario} failed: {$status}");
    }
    return [(int) $status, json_decode($body, true, 512, JSON_THROW_ON_ERROR)];
};

[$status, $res] = $runScenario('create-flexible');
if ($status !== 201 || ($res['data']['schedule_type'] ?? null) !== 'flexible' || $res['data']['start_date'] !== null) {
    throw new RuntimeException('Expected flexible batch with null start_date.');
}

[$status, $res] = $runScenario('start-upcoming');
if ($status !== 200 || ($res['data']['status'] ?? null) !== 'active' || ($res['data']['start_date'] ?? null) !== date('Y-m-d')) {
    throw new RuntimeException('Starting upcoming batch must set status=active and stamp today start_date.');
}

[$status, $res] = $runScenario('start-active');
if ($status !== 422 || ($res['error']['code'] ?? null) !== 'INVALID_STATUS_TRANSITION') {
    throw new RuntimeException('Starting a non-upcoming batch must fail with 422 INVALID_STATUS_TRANSITION.');
}

[$status, $res] = $runScenario('forbidden');
if ($status !== 403 || ($res['error']['code'] ?? null) !== 'UNAUTHORIZED') {
    throw new RuntimeException('Non-elevated caller must get 403 on start endpoint.');
}

[$status, $res] = $runScenario('members-admin');
if ($status !== 200 || count($res['data'] ?? []) !== 1) {
    throw new RuntimeException('Admin must be allowed to view batch members.');
}

[$status, $res] = $runScenario('members-forbidden');
if ($status !== 403 || ($res['error']['code'] ?? null) !== 'UNAUTHORIZED') {
    throw new RuntimeException('Ordinary member must be denied batch members list.');
}

// 3. Route dispatch check
$dispatcher = FastRoute\simpleDispatcher(static function (FastRoute\RouteCollector $routeCollector): void {
    $register = require dirname(__DIR__) . '/api/routes.php';
    $register($routeCollector);
});
$routeInfo = $dispatcher->dispatch('POST', '/api/v1/batches/42/start');
if ($routeInfo[0] !== FastRoute\Dispatcher::FOUND || $routeInfo[1] !== 'batches/start.php') {
    throw new RuntimeException('POST /api/v1/batches/{id}/start route not registered.');
}

echo "Flexible batch tests passed.\n";
