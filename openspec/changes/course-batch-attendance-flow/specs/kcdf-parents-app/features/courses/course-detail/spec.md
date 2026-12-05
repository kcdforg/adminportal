## ADDED Requirements

### Requirement: MEM-PRG-005 Batch classes with attendance
Opening a course entry SHALL show classes conducted for that batch, each marked Attended, Absent, Excused or Not marked for the selected student; late is displayed as Attended.

#### Scenario: View classes
- **WHEN** a parent opens a course entry
- **THEN** classes are listed newest first with the student's attendance status

#### Scenario: Not family batch
- **WHEN** the batch has no enrolled family member
- **THEN** access is denied and no data is returned
