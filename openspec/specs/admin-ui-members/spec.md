# admin-ui-members Specification

## Purpose
Screen and component behavior for members in the admin portal. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: UI-ADM-018-01 Back Edit: Screen structure
The system SHALL satisfy this requirement: The back edit screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Back Edit; Personal Information).

### Requirement: UI-ADM-018-02 Back Edit: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Back; Edit.

### Requirement: UI-ADM-018-03 Back Edit: Navigation
The system SHALL satisfy this requirement: The user can navigate to related screens from this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user can navigate to the relevant area (/members).

### Requirement: UI-ADM-018-04 Back Edit: Conditional UI states
The system SHALL satisfy this requirement: The back edit screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; provides a clear way to move to related screens.

### Requirement: UI-ADM-019-01 Member Form: Screen structure
The system SHALL satisfy this requirement: The member form screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading.

### Requirement: UI-ADM-019-02 Member Form: Input controls
The system SHALL satisfy this requirement: The member form screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: first_name (input); last_name (input); email (input); mobile (input); gender (select); date_of_birth (input); status (select).

### Requirement: UI-ADM-019-03 Member Form: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Cancel.

### Requirement: UI-ADM-019-04 Member Form: Conditional UI states
The system SHALL satisfy this requirement: The member form screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen explains when data cannot be loaded or an action fails; indicates when an action is unavailable.

### Requirement: UI-ADM-020-01 Members: Screen structure
The system SHALL satisfy this requirement: The members screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Members).

### Requirement: UI-ADM-020-02 Members: Input controls
The system SHALL satisfy this requirement: The members screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: Type to search (input); Status All statuses Active Inactive Suspended (select).

### Requirement: UI-ADM-020-03 Members: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Add Member; View details; Edit member.

### Requirement: UI-ADM-020-04 Members: Conditional UI states
The system SHALL satisfy this requirement: The members screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; explains when there is no content to display; supports navigating between pages of results; provides a clear way to move to related screens.
