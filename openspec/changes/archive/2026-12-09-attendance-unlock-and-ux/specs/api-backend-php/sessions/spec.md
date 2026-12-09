## ADDED Requirements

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
