# Enrollment Report Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/features/reports/enrollment-report/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: UI-ADM-028-01 Enrollment Report: Screen structure
The system SHALL satisfy this requirement: The enrollment report screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Enrollment Report; Total Enrollments).
### Requirement: UI-ADM-028-02 Enrollment Report: Input controls
The system SHALL satisfy this requirement: The enrollment report screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: batch_id (select); status (select); date_from (input); date_to (input).
### Requirement: UI-ADM-028-03 Enrollment Report: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Export CSV; Generate.
### Requirement: UI-ADM-028-04 Enrollment Report: Conditional UI states
The system SHALL satisfy this requirement: The enrollment report screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; indicates when an action is unavailable.
