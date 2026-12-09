## MODIFIED Requirements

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
