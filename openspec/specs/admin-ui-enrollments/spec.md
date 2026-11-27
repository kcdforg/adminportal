# admin-ui-enrollments Specification

## Purpose
Screen and component behavior for enrollments in the admin portal. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: UI-ADM-008-01 Enroll Member: Screen structure
The system SHALL satisfy this requirement: The enroll member screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Enroll Member).

### Requirement: UI-ADM-008-02 Enroll Member: Input controls
The system SHALL satisfy this requirement: The enroll member screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: family_id (select); member_id (select); batch_id (select); notes (textarea).

### Requirement: UI-ADM-008-03 Enroll Member: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Cancel.

### Requirement: UI-ADM-008-04 Enroll Member: Conditional UI states
The system SHALL satisfy this requirement: The enroll member screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen explains when data cannot be loaded or an action fails; indicates when an action is unavailable.

### Requirement: UI-ADM-009-01 Enrollments: Screen structure
The system SHALL satisfy this requirement: The enrollments screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Enrollments).

### Requirement: UI-ADM-009-02 Enrollments: Input controls
The system SHALL satisfy this requirement: The enrollments screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: Status All Active Cancelled Completed (select); Payment Status All Pending Paid Overdue Waived (select).

### Requirement: UI-ADM-009-03 Enrollments: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Enroll Member; Cancel enrollment.

### Requirement: UI-ADM-009-04 Enrollments: Conditional UI states
The system SHALL satisfy this requirement: The enrollments screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; explains when there is no content to display; indicates when an action is unavailable; supports navigating between pages of results.
