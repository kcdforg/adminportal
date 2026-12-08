# Course Detail Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-parents-app/features/courses/course-detail/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: UI-MEM-001-01 View course information
The system SHALL satisfy this requirement: A member can review the details of a selected course or program.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The page identifies the selected course and presents its available description and schedule information.
- **THEN** Unavailable details are not presented as confirmed information.
### Requirement: UI-MEM-001-02 Return to course list
The system SHALL satisfy this requirement: A member can return to the course list from the detail screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The return action is clearly labeled.
- **THEN** The member can recover from a missing or unavailable course by returning to the list.
### Requirement: UI-MEM-001-03 Navigate to the course list
The system SHALL satisfy this requirement: A member can navigate back to the course list from the detail screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The destination is clearly identified.
- **THEN** The member can recover from a missing or unavailable course by returning to the list.
### Requirement: UI-MEM-001-04 Handle course loading and unavailable states
The system SHALL satisfy this requirement: The detail screen explains when course information is loading or cannot be shown.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Loading feedback is displayed while details are retrieved.
- **THEN** A missing or unavailable course has a clear message.
- **THEN** The screen does not show unrelated or stale course information.

### Requirement: MEM-PRG-005 Batch classes with attendance
Opening a course entry SHALL show classes conducted for that batch, each marked Attended, Absent, Excused or Not marked for the selected student; late is displayed as Attended.

#### Scenario: View classes
- **WHEN** a parent opens a course entry
- **THEN** classes are listed newest first with the student's attendance status

#### Scenario: Not family batch
- **WHEN** the batch has no enrolled family member
- **THEN** access is denied and no data is returned

### Requirement: MEM-PRG-007 Course detail batch status and schedule summary
The Course Detail summary SHALL display the batch's lifecycle status (`Upcoming`, `Active`, `Completed`) and schedule summary (`"Flexible schedule"` when flexible/unscheduled, or the configured days/time when fixed), and SHALL clearly show when an `upcoming` batch has no conducted classes yet.

#### Scenario: Open upcoming flexible batch
- **WHEN** a parent opens an enrolled `upcoming` flexible batch that has no completed classes yet
- **THEN** the summary shows the `Upcoming` status and `Flexible schedule`, and the classes section displays the empty state

#### Scenario: Batch not enrolled for family
- **WHEN** a parent requests a batch in which no active family member is enrolled
- **THEN** access is denied and an error state is displayed
