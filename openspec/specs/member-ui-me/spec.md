# member-ui-me Specification

## Purpose
Screen and component behavior for me in the member portal. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: UI-MEM-008-01 Profile: Screen structure
The system SHALL satisfy this requirement: The profile screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading.

### Requirement: UI-MEM-008-02 Profile: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Email; Mobile; Date of birth; View my family; Sign out.

### Requirement: UI-MEM-008-03 Profile: Navigation
The system SHALL satisfy this requirement: The user can navigate to related screens from this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user can navigate to the relevant area (/me/family).

### Requirement: UI-MEM-008-04 Profile: Conditional UI states
The system SHALL satisfy this requirement: The profile screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; explains when data cannot be loaded or an action fails; provides a clear way to move to related screens.
