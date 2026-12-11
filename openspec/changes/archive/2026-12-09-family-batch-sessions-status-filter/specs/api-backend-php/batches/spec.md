## MODIFIED Requirements

### Requirement: API-BAT-011 Member batch classes with attendance
`GET /api/v1/me/batches/{id}/sessions?student_id=` SHALL return batch sessions with the student's attendance status, supporting an optional `status` query filter (`all`, `scheduled`, `completed`, `cancelled`, `postponed`, or comma-separated statuses, defaulting to `all`), SHALL return `422` (`VALIDATION_FAILED`) for an invalid `status` value, and SHALL return `403` unless the caller and student are active members of the enrollment's family and the student is enrolled in the batch.

#### Scenario: Filter by status or fetch all
- **WHEN** an active family member calls `GET /api/v1/me/batches/{id}/sessions?student_id=` with no `status` or `status=all`, or with `status=completed` / `status=scheduled`
- **THEN** matching sessions are returned newest first with that student's `attendance_status`, or `422` (`VALIDATION_FAILED`) when `status` contains an unsupported value

#### Scenario: Forbidden
- **WHEN** the student is not a family member enrolled in the batch
- **THEN** the response is 403
