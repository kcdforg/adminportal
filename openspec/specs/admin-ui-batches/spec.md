# admin-ui-batches Specification

## Purpose
Screen and component behavior for batches in the admin portal. (Migrated from the working requirements; status: draft until approved.)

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

### Requirement: UI-ADM-005-01 Create Batch: Screen structure
The system SHALL satisfy this requirement: The create batch screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Create Batch).

### Requirement: UI-ADM-005-02 Create Batch: Input controls
The system SHALL satisfy this requirement: The create batch screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: batch_name (input); program_id (select); trainer_id (select); capacity (input); start_date (input); end_date (input); start_time (input); end_time (input); schedule_days (input).

### Requirement: UI-ADM-005-03 Create Batch: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Back; Cancel.

### Requirement: UI-ADM-005-04 Create Batch: Navigation
The system SHALL satisfy this requirement: The user can navigate to related screens from this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user can navigate to the relevant area (/batches).

### Requirement: UI-ADM-005-05 Create Batch: Conditional UI states
The system SHALL satisfy this requirement: The create batch screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen explains when data cannot be loaded or an action fails; indicates when an action is unavailable; provides a clear way to move to related screens.

### Requirement: UI-ADM-006-01 Batches: Screen structure
The system SHALL satisfy this requirement: The batches screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Batches).

### Requirement: UI-ADM-006-02 Batches: Input controls
The system SHALL satisfy this requirement: The batches screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: Status All Upcoming Active Completed Cancelled (select).

### Requirement: UI-ADM-006-03 Batches: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: New Batch; View batch; Edit batch.

### Requirement: UI-ADM-006-04 Batches: Navigation
The system SHALL satisfy this requirement: The user can navigate to related screens from this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user can navigate to the relevant area (/batches/new).

### Requirement: UI-ADM-006-05 Batches: Conditional UI states
The system SHALL satisfy this requirement: The batches screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; explains when there is no content to display; supports navigating between pages of results; provides a clear way to move to related screens.
