# Courses Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-parents-app/features/courses/courses/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: UI-MEM-002-01 Courses: Screen structure
The system SHALL satisfy this requirement: The courses screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading.
### Requirement: UI-MEM-002-02 Courses: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: · Trainer.
### Requirement: UI-MEM-002-03 Courses: Conditional UI states
The system SHALL satisfy this requirement: The courses screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides a clear way to move to related screens.
### Requirement: MEM-PRG-002 Browse programs and courses
The system SHALL satisfy this requirement: A member can browse programs or courses that are available to them.

Actor: Signed-in members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Each item displays the information a member needs to decide whether to learn more.
- **THEN** Loading, empty, and unavailable states are clearly distinguished.
- **THEN** Only programs approved for member visibility are shown.
### Requirement: MEM-PRG-003 View program or course details
The system SHALL satisfy this requirement: A member can open an available program or course to review its details.

Actor: Signed-in members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The detail view identifies the selected item and presents its relevant description and schedule information.
- **THEN** A missing or unavailable item produces a clear message and a way to return to the list.
- **THEN** The member can proceed to the enrollment information or action when enrollment is available.

### Requirement: MEM-PRG-004 Family-subscribed courses only
The Courses tab SHALL list only courses in which at least one family member is enrolled, one entry per student and batch, showing course, batch and student name. Courses with no family enrollment SHALL NOT be shown.

#### Scenario: Subscribed courses
- **WHEN** a parent opens the Courses tab
- **THEN** only entries for enrolled family members' batches are listed

#### Scenario: None subscribed
- **WHEN** no family member is enrolled
- **THEN** an empty state is shown

### Requirement: MEM-PRG-006 Course batch status and flexible schedule
Each enrolled batch entry on the Courses screen SHALL display the batch's lifecycle status (`Upcoming`, `Active`, `Completed`) including `upcoming` batches, and SHALL display `"Flexible schedule"` when `schedule_type` is `flexible` or no fixed schedule is set.

#### Scenario: Enrolled in upcoming flexible batch
- **WHEN** a parent views the Courses tab and a family member is enrolled in an `upcoming` flexible batch
- **THEN** the card displays the course, batch, student name, `Upcoming` status label, and `Flexible schedule`

#### Scenario: Unauthenticated member
- **WHEN** an unauthenticated user navigates to `/courses`
- **THEN** `memberAuthGuard` redirects to `/login`
