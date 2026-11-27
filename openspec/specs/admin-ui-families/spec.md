# admin-ui-families Specification

## Purpose
Screen and component behavior for families in the admin portal. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: UI-ADM-010-01 Edit: Screen structure
The system SHALL satisfy this requirement: The edit screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Edit; Family Details; Husband / Father; Wife / Mother; Other Members (Guardians); Children).

### Requirement: UI-ADM-010-02 Edit: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Back to Families; Edit; Retry family details; Retry; Add Husband; Add Wife; Add Son; Add Daughter; Deactivate member login; Remove member.

### Requirement: UI-ADM-010-03 Edit: Navigation
The system SHALL satisfy this requirement: The user can navigate to related screens from this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user can navigate to the relevant area (/families).

### Requirement: UI-ADM-010-04 Edit: Conditional UI states
The system SHALL satisfy this requirement: The edit screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; explains when data cannot be loaded or an action fails; provides a clear way to move to related screens.

### Requirement: UI-ADM-013-01 Family Form: Screen structure
The system SHALL satisfy this requirement: The family form screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading.

### Requirement: UI-ADM-013-02 Family Form: Input controls
The system SHALL satisfy this requirement: The family form screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: family_code (input); family_name (input); status (select); line1 (input); line2 (input); taluk (input); village (input); city (input); state (input); pincode (input); country (input).

### Requirement: UI-ADM-013-03 Family Form: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Cancel.

### Requirement: UI-ADM-013-04 Family Form: Conditional UI states
The system SHALL satisfy this requirement: The family form screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen explains when data cannot be loaded or an action fails; explains when there is no content to display; indicates when an action is unavailable.

### Requirement: UI-ADM-014-01 Families: Screen structure
The system SHALL satisfy this requirement: The families screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Families).

### Requirement: UI-ADM-014-02 Families: Input controls
The system SHALL satisfy this requirement: The families screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: Search families (input); Status All statuses Active Inactive Suspended (select).

### Requirement: UI-ADM-014-03 Families: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Add Family; View family; Edit family.

### Requirement: UI-ADM-014-04 Families: Conditional UI states
The system SHALL satisfy this requirement: The families screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; explains when there is no content to display; supports navigating between pages of results; provides a clear way to move to related screens.

### Requirement: UI-ADM-011-01 Family Member Form: Screen structure
The system SHALL satisfy this requirement: The family member form screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading.

### Requirement: UI-ADM-011-02 Family Member Form: Input controls
The system SHALL satisfy this requirement: The family member form screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: first_name (input); last_name (input); email (input); mobile (input); date_of_birth (input); member_role (select).

### Requirement: UI-ADM-011-03 Family Member Form: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Cancel.

### Requirement: UI-ADM-011-04 Family Member Form: Conditional UI states
The system SHALL satisfy this requirement: The family member form screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen indicates when an action is unavailable.

### Requirement: UI-ADM-012-01 Member Login Form: Screen structure
The system SHALL satisfy this requirement: The member login form screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading.

### Requirement: UI-ADM-012-02 Member Login Form: Input controls
The system SHALL satisfy this requirement: The member login form screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: username (input); display_name (input); password (input); is_active (input).

### Requirement: UI-ADM-012-03 Member Login Form: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Cancel.

### Requirement: UI-ADM-012-04 Member Login Form: Conditional UI states
The system SHALL satisfy this requirement: The member login form screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen indicates when an action is unavailable.
