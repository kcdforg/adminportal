# Session Attendance Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/features/sessions/session-attendance/spec.md` so changes remain traceable across the affected applications.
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
### Requirement: UI-ADM-030-01 Back: Screen structure
The system SHALL satisfy this requirement: The back screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Back).
### Requirement: UI-ADM-030-02 Back: Input controls
The system SHALL satisfy this requirement: The back screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: Attendance for Present Absent Late Excused (select).
### Requirement: UI-ADM-030-03 Back: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Back.
### Requirement: UI-ADM-030-04 Back: Conditional UI states
The system SHALL satisfy this requirement: The back screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; indicates when an action is unavailable.
