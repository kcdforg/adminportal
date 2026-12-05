## ADDED Requirements

### Requirement: ADM-BAT-004 Batch students
The batch detail page SHALL list the students enrolled in the batch.

#### Scenario: View students
- **WHEN** an admin opens a batch
- **THEN** enrolled students are listed with name and enrollment status

### Requirement: ADM-BAT-005 Batch classes
The batch detail page SHALL list classes (sessions) conducted for the batch with date, time, status and attendance summary, and allow adding a class.

#### Scenario: View classes
- **WHEN** an admin opens a batch
- **THEN** classes are listed newest first with present/absent counts

### Requirement: ADM-BAT-006 Student attendance in batch
The batch detail page SHALL show each student's attendance per class and an overall attendance count including present, late and excused, and SHALL let an admin mark or correct attendance for a class unless the class is locked.

#### Scenario: Mark attendance
- **WHEN** an admin marks a student present or absent for an unlocked class
- **THEN** the record is saved and the summaries update

#### Scenario: Locked class
- **WHEN** a class is locked
- **THEN** attendance is read-only
