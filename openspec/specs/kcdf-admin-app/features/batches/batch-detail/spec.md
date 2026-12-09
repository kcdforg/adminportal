# Batch Detail Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/features/batches/batch-detail/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: UI-ADM-004-01 Back: Screen structure
The system SHALL satisfy this requirement: The back screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Back).
### Requirement: UI-ADM-004-02 Back: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Back; Info; Members (); Sessions (); Add Session; View attendance.
### Requirement: UI-ADM-004-03 Back: Navigation
The system SHALL satisfy this requirement: The user can navigate to related screens from this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user can navigate to the relevant area (/batches).
### Requirement: UI-ADM-004-04 Back: Conditional UI states
The system SHALL satisfy this requirement: The back screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; provides a clear way to move to related screens.

### Requirement: ADM-BAT-004 Batch students
The batch detail page SHALL list the students enrolled in the batch in a students tab, displaying name and enrollment status. Clicking a student SHALL display their detailed attendance history.

#### Scenario: View students
- **WHEN** an admin opens a batch
- **THEN** the students tab is displayed listing enrolled students with name and enrollment status

#### Scenario: Student detail attendance
- **WHEN** an admin clicks a student name
- **THEN** the student's attendance history is displayed with class name, date, and attendance status (Present, Late, Absent, Excused, Not marked)

### Requirement: ADM-BAT-005 Batch classes
The batch detail page SHALL list classes (sessions) conducted for the batch in a classes tab with date, time, status and attendance summary, and allow adding a class. Clicking a class date SHALL open a class view listing all enrolled students with their attendance status for that class.

#### Scenario: View classes
- **WHEN** an admin opens a batch and views the classes tab
- **THEN** classes are listed newest first with present/absent counts

#### Scenario: Class attendance drill-down
- **WHEN** an admin clicks a class date
- **THEN** the class view shows how many students attended (present or late) and lists every enrolled student with their attendance status

### Requirement: ADM-BAT-006 Attendance matrix
The batch detail page SHALL display a consolidated two-dimensional color-coded attendance matrix in the Attendance tab with enrolled students as rows and conducted class dates as columns (with a toggle to include all scheduled/cancelled classes), rendering each student-class intersection with color-coded styling and a legend for `Present`, `Late`, `Absent`, `Excused`, and `Not marked` along with per-student and per-class attendance totals. The matrix SHALL remain non-editable.

#### Scenario: View attendance matrix
- **WHEN** an admin opens a batch and views the Attendance tab
- **THEN** a two-dimensional table is displayed with students in rows, conducted class dates in columns, a color legend, and color-coded status cells at each student-class intersection

#### Scenario: Locked class in matrix
- **WHEN** a class is locked
- **THEN** attendance data for that class is displayed with a lock indicator in the header and remains non-editable

#### Scenario: Filter conducted vs all classes
- **WHEN** a batch has upcoming, cancelled, or postponed classes without recorded attendance
- **THEN** the Attendance tab defaults to conducted classes and offers a toggle to view all classes

### Requirement: ADM-BAT-007 Edit attendance
The batch detail page SHALL let an elevated admin navigate to the session attendance screen from the Classes tab or class drill-down view (to mark attendance when unlocked or view attendance when locked) and SHALL offer Lock and Unlock actions (confirming before unlocking) on each class. The attendance matrix and student views SHALL NOT allow editing.

#### Scenario: Mark attendance
- **WHEN** an admin opens an unlocked class and selects Mark attendance
- **THEN** the session attendance page opens where attendance can be saved, and the batch summaries reflect it on return

#### Scenario: Locked class
- **WHEN** a class is locked
- **THEN** the Mark attendance action is replaced by View attendance (read-only) and an Unlock attendance action is offered

#### Scenario: Unlock a locked class from batch detail
- **WHEN** an elevated admin clicks Unlock attendance on a locked class and confirms
- **THEN** `POST /api/v1/sessions/{id}/unlock` is called, the session updates to unlocked, and a confirmation toast is shown

### Requirement: ADM-BAT-009 Start and complete batch
The batch detail screen SHALL display the batch's `schedule_type` (`Flexible` or `Fixed repeating`), SHALL render missing `start_date` or `end_date` as `—`, SHALL offer a **Start Batch** action when `status` is `upcoming` that invokes `POST /api/v1/batches/{id}/start`, SHALL offer a **Complete Batch** action when `status` is `active`, and SHALL keep manual **Add Class** available for both `upcoming` and `active` batches.

#### Scenario: Start an upcoming batch
- **WHEN** an elevated administrator views an `upcoming` batch and clicks **Start Batch**
- **THEN** `POST /api/v1/batches/{id}/start` is called, the batch badge updates to `active`, any blank `start_date` displays the stamped start date, and a confirmation toast is shown

#### Scenario: Complete an active batch
- **WHEN** an elevated administrator views an `active` batch and clicks **Complete Batch**
- **THEN** the batch status updates to `completed` and **Start Batch** / **Complete Batch** actions are hidden

#### Scenario: Add class while batch is upcoming
- **WHEN** an elevated administrator views the Classes tab of an `upcoming` batch
- **THEN** the **Add Class** button remains available to manually add a class session

#### Scenario: Start request fails
- **WHEN** `POST /api/v1/batches/{id}/start` returns an error
- **THEN** an error toast is shown and the displayed batch status remains unchanged

### Requirement: ADM-BAT-011 Display session time and hours in Classes list
The batch detail Classes tab SHALL display each session's `start_time` alongside its `end_time` or `duration_hours` when present, without rendering trailing placeholder dashes when `end_time` is null.

#### Scenario: Session with start time and hours
- **WHEN** a session has `start_time` and `duration_hours` (or `end_time`)
- **THEN** the Classes table Time column displays the start time and end time/hours cleanly

#### Scenario: Session with start time only
- **WHEN** a session has `start_time` and neither `end_time` nor `duration_hours`
- **THEN** only `start_time` is shown without `– —`
