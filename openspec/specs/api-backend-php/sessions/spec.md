# Sessions Specification

## Purpose
Define the behavior and observable acceptance scenarios for `api-backend-php/sessions/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: API-SES-001 Browse batch sessions
The system SHALL satisfy this requirement: An eligible user browses sessions associated with a batch.

Actor: Authorized batch viewers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
### Requirement: API-SES-002 View session details
The system SHALL satisfy this requirement: An eligible user opens a particular batch session.

Actor: Authorized batch viewers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
### Requirement: API-SES-003 Schedule batch session
An elevated administrator SHALL create a session for an existing batch with required `session_date` and `session_type`, optional `start_time`, optional `duration_hours` (positive number `> 0` and `<= 24`, up to 2 decimal places), and optional `end_time`, automatically computing `end_time` from `start_time` + `duration_hours` when `start_time` and `duration_hours` are provided without `end_time` and the computed end time stays within the same day.

#### Scenario: Create session with start_time and duration_hours
- **WHEN** an elevated administrator submits `POST /api/v1/batches/{id}/sessions` with `session_date`, `session_type`, `start_time: "09:00"`, and `duration_hours: 1.5` without `end_time`
- **THEN** the session is created with `duration_hours` equal to `1.5` and `end_time` computed as `"10:30:00"` (or `"10:30"`)

#### Scenario: Create session with start_time only
- **WHEN** an elevated administrator submits `POST /api/v1/batches/{id}/sessions` with `session_date`, `session_type`, and `start_time: "09:00"` and omits both `duration_hours` and `end_time`
- **THEN** the session is created with `duration_hours: null` and `end_time: null`

#### Scenario: Invalid duration_hours or end_time order
- **WHEN** `duration_hours` is non-positive, greater than `24`, or `end_time` is at or before `start_time`
- **THEN** the response is `422` (`VALIDATION_FAILED`) with field-level `details`

#### Scenario: Unauthorized caller
- **WHEN** a non-elevated user submits `POST /api/v1/batches/{id}/sessions`
- **THEN** the response is `403` (`UNAUTHORIZED`)

### Requirement: API-SES-004 Update batch session
An authorized editor SHALL update supported session details, including `duration_hours` for elevated administrators, recomputing `end_time` when `start_time` or `duration_hours` changes without an explicit `end_time` and keeping explicit `end_time` validation (`end_time > start_time`).

#### Scenario: Update session duration_hours
- **WHEN** an elevated administrator updates `duration_hours` via `PUT /api/v1/sessions/{id}` without sending `end_time`
- **THEN** `duration_hours` is saved, `end_time` is updated when `start_time` is present within the same day, and the updated session is returned

#### Scenario: Unauthorized editor
- **WHEN** a user who cannot edit the session sends `PUT /api/v1/sessions/{id}`
- **THEN** the response is `403` (`UNAUTHORIZED`)
### Requirement: API-SES-005 Lock session attendance
The system SHALL satisfy this requirement: An authorized manager can lock a session’s attendance to prevent further changes.

Actor: Authorized attendance managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
### Requirement: API-SES-006 Unlock session attendance
An elevated administrator (`admin_super` or `admin_program_manager`) SHALL unlock a session's locked attendance via `POST /api/v1/sessions/{id}/unlock`, setting `attendance_locked` to `false`, recording an `unlock` entry in `activity_logs`, and returning the updated session.

#### Scenario: Unlock locked session
- **WHEN** an elevated administrator sends `POST /api/v1/sessions/{id}/unlock` for a session with `attendance_locked: true`
- **THEN** `attendance_locked` is updated to `false`, an `unlock` activity log entry is recorded, and the updated session is returned with `200`

#### Scenario: Session is not locked
- **WHEN** an elevated administrator sends `POST /api/v1/sessions/{id}/unlock` for a session with `attendance_locked: false`
- **THEN** the response is `422` (`NOT_LOCKED`)

#### Scenario: Session not found
- **WHEN** an elevated administrator sends `POST /api/v1/sessions/{id}/unlock` for a non-existent session
- **THEN** the response is `404` (`NOT_FOUND`)

#### Scenario: Unauthorized caller
- **WHEN** a non-elevated user or trainer sends `POST /api/v1/sessions/{id}/unlock`
- **THEN** the response is `403` (`UNAUTHORIZED`)
