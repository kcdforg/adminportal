# admin-ui-sessions Specification

## Purpose
Screen and component behavior for sessions in the admin portal. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: UI-ADM-030-01 Back: Screen structure
The system SHALL satisfy this requirement: The back screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Back).

### Requirement: UI-ADM-030-02 Back: Input controls
The system SHALL satisfy this requirement: The back screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: Attendance for Present Absent Late Excused (select).

### Requirement: UI-ADM-030-03 Back: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Back.

### Requirement: UI-ADM-030-04 Back: Conditional UI states
The system SHALL satisfy this requirement: The back screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; indicates when an action is unavailable.

### Requirement: UI-ADM-031-01 Session Form: Screen structure
The system SHALL satisfy this requirement: The session form screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading.

### Requirement: UI-ADM-031-02 Session Form: Input controls
The system SHALL satisfy this requirement: The session form screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: session_date (input); session_type (select); start_time (input); end_time (input); title (input); topics_covered (textarea); homework (textarea); notes (textarea); status (select).

### Requirement: UI-ADM-031-03 Session Form: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Cancel.

### Requirement: UI-ADM-031-04 Session Form: Conditional UI states
The system SHALL satisfy this requirement: The session form screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen explains when data cannot be loaded or an action fails; indicates when an action is unavailable.
