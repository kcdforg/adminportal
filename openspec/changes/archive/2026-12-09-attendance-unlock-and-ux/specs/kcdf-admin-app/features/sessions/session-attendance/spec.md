## MODIFIED Requirements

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

### Requirement: UI-ADM-030-02 Back: Input controls
The session attendance screen SHALL provide clearly labeled interactive controls appropriate to the task: segmented status buttons for `Present`, `Late`, `Absent`, and `Excused`, a student filter input, and an optional remarks input per member.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** the screen provides accessible segmented status buttons (`Present`, `Late`, `Absent`, `Excused`), a search filter, and a remarks field for each member
