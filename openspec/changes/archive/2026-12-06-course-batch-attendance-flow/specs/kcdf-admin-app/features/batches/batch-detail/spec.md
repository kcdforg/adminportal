## ADDED Requirements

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
The batch detail page SHALL display a consolidated attendance matrix in a separate tab showing students in rows and classes in columns with attendance data in each cell. The matrix SHALL be non-editable and show Present/Late, Absent, Excused, or Not marked status for each student-class combination.

#### Scenario: View attendance matrix
- **WHEN** an admin opens a batch and views the attendance matrix tab
- **THEN** a table is displayed with students listed row-wise in the first column and classes listed column-wise in the first row, with attendance status in each cell

#### Scenario: Locked class in matrix
- **WHEN** a class is locked
- **THEN** attendance data for that class is displayed but not editable

### Requirement: ADM-BAT-007 Edit attendance
The batch detail page SHALL let an admin mark or correct attendance for a class, through a "Mark attendance" action in the class view that opens the session attendance page, when the class is not locked. The attendance matrix and student views SHALL NOT allow editing.

#### Scenario: Mark attendance
- **WHEN** an admin opens an unlocked class and selects Mark attendance
- **THEN** the session attendance page opens where present or absent can be saved, and the batch summaries reflect it on return

#### Scenario: Locked class
- **WHEN** a class is locked
- **THEN** the Mark attendance action is not offered and attendance is read-only
