## MODIFIED Requirements

### Requirement: API-BAT-003 Create batch
An elevated administrator SHALL create a batch attached to an existing program and existing trainer with `schedule_type` defaulting to `flexible` (`flexible` or `fixed`). `start_date`, `end_date`, `schedule_days`, `start_time`, and `end_time` SHALL be optional; when both `start_date` and `end_date` are provided, `end_date` SHALL be on or after `start_date`; when either `start_time` or `end_time` is provided, both SHALL be provided and `end_time` SHALL be after `start_time`.

#### Scenario: Create flexible batch without dates or times
- **WHEN** an elevated administrator submits `POST /api/v1/batches` with valid `program_id`, `batch_name`, and `trainer_id` and omits `start_date`, `end_date`, `schedule_days`, `start_time`, and `end_time`
- **THEN** the batch is created with `status` set to `upcoming`, `schedule_type` set to `flexible`, and null schedule/date fields

#### Scenario: Create same-day batch
- **WHEN** an elevated administrator submits `POST /api/v1/batches` with `end_date` equal to `start_date`
- **THEN** validation succeeds and the batch is created

#### Scenario: Missing trainer or inverted time/date range
- **WHEN** a request omits `trainer_id`, sets `end_date` before `start_date`, sets `end_time` at or before `start_time`, or provides only one of `start_time`/`end_time`
- **THEN** the response is `422` (`VALIDATION_FAILED`) with field-level `details`

#### Scenario: Non-elevated caller
- **WHEN** a member or non-elevated user submits `POST /api/v1/batches`
- **THEN** the response is `403`

### Requirement: API-BAT-004 Update batch
An elevated administrator SHALL update supported batch fields (`batch_name`, `schedule_type`, `capacity`, `trainer_id`, `start_date`, `end_date`, `schedule_days`, `start_time`, `end_time`, `status`), normalizing empty date/time/schedule strings to `null` and enforcing `end_date >= start_date` and `end_time > start_time` when provided.

#### Scenario: Update schedule type or clear optional dates
- **WHEN** an elevated administrator sends `PUT /api/v1/batches/{id}` changing `schedule_type` or clearing optional `start_date`/`end_date`/`schedule_days`
- **THEN** the updated batch is saved, logged in `activity_logs`, and returned with status `200`

#### Scenario: Non-elevated caller
- **WHEN** a non-elevated user sends `PUT /api/v1/batches/{id}`
- **THEN** the response is `403`

## ADDED Requirements

### Requirement: API-BAT-012 Start batch
An elevated administrator SHALL start an `upcoming` batch via `POST /api/v1/batches/{id}/start`, transitioning `status` to `active` and setting `start_date` to the supplied `start_date` (or today's date when the batch has no `start_date`).

#### Scenario: Start an upcoming flexible batch without a start date
- **WHEN** an elevated administrator calls `POST /api/v1/batches/{id}/start` on an `upcoming` batch whose `start_date` is `null`
- **THEN** the batch `status` becomes `active`, `start_date` is set to the current date, the action is logged, and the updated batch is returned

#### Scenario: Reject starting a batch that is not upcoming
- **WHEN** an elevated administrator calls `POST /api/v1/batches/{id}/start` on an `active`, `completed`, or `cancelled` batch
- **THEN** the response is `422` (`INVALID_STATUS_TRANSITION`) and the batch is unchanged

#### Scenario: Non-elevated caller
- **WHEN** a non-elevated user calls `POST /api/v1/batches/{id}/start`
- **THEN** the response is `403`

### Requirement: API-BAT-013 Member course schedule metadata
`GET /api/v1/me/courses` SHALL return enrolled family batches across `upcoming`, `active`, and `completed` batch statuses and SHALL include `schedule_type`, `start_date`, `end_date`, `schedule_days`, `start_time`, and `end_time` on each batch object.

#### Scenario: Family member enrolled in upcoming flexible batch
- **WHEN** an authenticated family member calls `GET /api/v1/me/courses` while a family member is enrolled in an `upcoming` flexible batch
- **THEN** that enrollment is returned with `batch.status` set to `upcoming` and `batch.schedule_type` set to `flexible`
