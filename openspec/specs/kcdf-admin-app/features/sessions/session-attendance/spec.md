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
An authorized user SHALL record attendance for eligible members of a session using one-click color-coded status buttons (`Present`, `Late`, `Absent`, `Excused`), optional per-student remarks, a student name filter, bulk actions (`Mark All Present`, `Mark Unmarked Present`, `Mark All Absent`), live status counts, and a `Save Attendance` (or `Save & Lock`) action.

#### Scenario: Mark and save attendance with one-click controls and bulk actions
- **WHEN** an authorized user opens an unlocked session attendance screen
- **THEN** each student row displays one-click `Present`, `Late`, `Absent`, and `Excused` toggle buttons and an optional remark field, bulk action buttons update matching rows immediately, and saving persists the selected records with confirmation feedback

#### Scenario: Filter students and view live counts
- **WHEN** the user types into the student filter or changes student statuses
- **THEN** the visible list filters by student name/email while the summary bar updates counts for `Total`, `Present`, `Late`, `Absent`, `Excused`, and `Unmarked`

### Requirement: ADM-SES-003 Review, correct, and lock attendance
An authorized user SHALL review saved attendance, correct it when unlocked, lock a session's attendance (confirming Save & Lock if unsaved edits exist), and unlock a locked session's attendance with confirmation so further corrections can be made.

#### Scenario: Review locked attendance and unlock
- **WHEN** an elevated admin opens a locked session's attendance screen
- **THEN** status and remark controls are read-only, a locked banner and header `Unlock Attendance` button are displayed, and confirming Unlock calls `POST /api/v1/sessions/{id}/unlock` and re-enables editing

#### Scenario: Lock with unsaved changes
- **WHEN** an admin clicks `Lock Session` while unsaved attendance edits exist
- **THEN** the admin is prompted to confirm saving and locking together before `attendance_locked` is enabled

### Requirement: UI-ADM-030-01 Back: Screen structure
The system SHALL satisfy this requirement: The back screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Back).
### Requirement: UI-ADM-030-02 Back: Input controls
The session attendance screen SHALL provide clearly labeled interactive controls appropriate to the task: segmented status buttons for `Present`, `Late`, `Absent`, and `Excused`, a student filter input, and an optional remarks input per member.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** the screen provides accessible segmented status buttons (`Present`, `Late`, `Absent`, `Excused`), a search filter, and a remarks field for each member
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
