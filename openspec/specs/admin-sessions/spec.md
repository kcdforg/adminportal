# admin-sessions Specification

## Purpose
This document covers scheduling batch sessions and recording attendance. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: ADM-SES-001 Schedule and update a session
The system SHALL satisfy this requirement: An authorized administrator can schedule a session for a batch and update its supported details.

Actor: Administrators with session-management access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The session is associated with a valid batch.
- **THEN** Required date and session information are validated.
- **THEN** The saved session is visible in the batch’s session list.

### Requirement: ADM-SES-002 Record attendance
The system SHALL satisfy this requirement: An authorized user can record attendance for eligible members of a session.

Actor: Staff with attendance-recording access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user can distinguish members with recorded attendance from those not yet recorded.
- **THEN** Attendance is saved against the correct session and member.
- **THEN** The user receives clear confirmation or validation feedback.

### Requirement: ADM-SES-003 Review, correct, and lock attendance
The system SHALL satisfy this requirement: An authorized user can review attendance, correct it when permitted, and lock a completed record if required.

Actor: Users with attendance-management access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Saved attendance remains visible when the session is reopened.
- **THEN** Corrections follow the agreed permissions and lock rules.
- **THEN** A locked record clearly indicates that further changes are restricted.
