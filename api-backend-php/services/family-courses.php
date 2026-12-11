<?php

declare(strict_types=1);

function getFamilyCourseEnrollments(Medoo\Medoo $database, int $profileId): array
{
    $query = $database->pdo->prepare(
        'SELECT e.id, e.member_id, e.batch_id, e.status, mp.first_name, mp.last_name, ' .
        'b.batch_name, b.schedule_type, b.start_date, b.end_date, b.schedule_days, b.start_time, b.end_time, ' .
        'b.status AS batch_status, b.program_id, p.program_name, p.program_type ' .
        'FROM enrollments e ' .
        'JOIN family_members caller ON caller.family_id = e.family_id AND caller.profile_id = :profile_id AND caller.status = :caller_status ' .
        'JOIN family_members student ON student.family_id = e.family_id AND student.profile_id = e.member_id AND student.status = :student_status ' .
        'JOIN member_profiles mp ON mp.id = e.member_id ' .
        'JOIN student_batches b ON b.id = e.batch_id ' .
        'JOIN programs p ON p.id = b.program_id ' .
        "WHERE e.status IN ('active', 'pending') ORDER BY e.enrolled_at DESC, e.id DESC"
    );
    $query->execute([':profile_id' => $profileId, ':caller_status' => 'active', ':student_status' => 'active']);
    $data = [];
    foreach ($query->fetchAll(PDO::FETCH_ASSOC) as $row) {
        $data[] = [
            'id' => (int) $row['id'],
            'member_id' => (int) $row['member_id'],
            'batch_id' => (int) $row['batch_id'],
            'status' => $row['status'],
            'member' => ['first_name' => $row['first_name'], 'last_name' => $row['last_name']],
            'batch' => [
                'id' => (int) $row['batch_id'],
                'batch_name' => $row['batch_name'],
                'schedule_type' => $row['schedule_type'] ?? 'flexible',
                'start_date' => $row['start_date'],
                'end_date' => $row['end_date'] ?? null,
                'schedule_days' => $row['schedule_days'] ?? null,
                'start_time' => $row['start_time'] ?? null,
                'end_time' => $row['end_time'] ?? null,
                'status' => $row['batch_status'],
                'program_id' => (int) $row['program_id'],
                'program' => [
                    'id' => (int) $row['program_id'],
                    'program_name' => $row['program_name'],
                    'program_type' => $row['program_type'],
                ],
            ],
        ];
    }
    return $data;
}

function canViewFamilyCourse(Medoo\Medoo $database, int $profileId, int $studentId, int $batchId): bool
{
    $query = $database->pdo->prepare(
        'SELECT 1 FROM enrollments e ' .
        'JOIN family_members caller ON caller.family_id = e.family_id AND caller.profile_id = :profile_id AND caller.status = :caller_status ' .
        'JOIN family_members student ON student.family_id = e.family_id AND student.profile_id = e.member_id AND student.status = :student_status ' .
        "WHERE e.member_id = :student_id AND e.batch_id = :batch_id AND e.status IN ('active', 'pending')"
    );
    $query->execute([
        ':profile_id' => $profileId,
        ':caller_status' => 'active',
        ':student_status' => 'active',
        ':student_id' => $studentId,
        ':batch_id' => $batchId,
    ]);
    return $query->fetchColumn() !== false;
}

function parseFamilyCourseSessionStatuses(?string $rawStatus): array
{
    if ($rawStatus === null) {
        return [];
    }

    $trimmed = strtolower(trim($rawStatus));
    if ($trimmed === '' || $trimmed === 'all') {
        return [];
    }

    $allowed = ['scheduled', 'completed', 'cancelled', 'postponed'];
    $parts = array_values(array_filter(array_map('trim', explode(',', $trimmed)), static fn (string $value): bool => $value !== ''));
    if ($parts === []) {
        return [];
    }
    if (in_array('all', $parts, true)) {
        return [];
    }

    foreach ($parts as $status) {
        if (!in_array($status, $allowed, true)) {
            throw new InvalidArgumentException('The status must be one of: all, scheduled, completed, cancelled, postponed.');
        }
    }

    return array_values(array_unique($parts));
}

function getFamilyCourseSessions(Medoo\Medoo $database, int $studentId, int $batchId, array $statuses = []): array
{
    $sql =
        'SELECT s.id, s.session_number, s.session_title, s.session_date, s.start_time, s.end_time, s.status, a.attendance_status ' .
        'FROM batch_sessions s LEFT JOIN attendance a ON a.batch_session_id = s.id AND a.member_id = :student_id ' .
        'WHERE s.batch_id = :batch_id';
    $params = [':student_id' => $studentId, ':batch_id' => $batchId];

    if ($statuses !== []) {
        $placeholders = [];
        foreach ($statuses as $index => $status) {
            $key = ':status_' . $index;
            $placeholders[] = $key;
            $params[$key] = $status;
        }
        $sql .= ' AND s.status IN (' . implode(', ', $placeholders) . ')';
    }

    $sql .= ' ORDER BY s.session_date DESC, s.session_number DESC, s.id DESC';
    $query = $database->pdo->prepare($sql);
    $query->execute($params);
    return $query->fetchAll(PDO::FETCH_ASSOC);
}
