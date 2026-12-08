# Session Form Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/features/sessions/session-form/spec.md` so changes remain traceable across the affected applications.
## Requirements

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

### Requirement: ADM-SES-004 Session start time and hours input
The session form SHALL require `start_time` (`HH:MM`), SHALL provide an optional `Duration (hours)` input (`duration_hours`, accepting positive decimal hours up to `24`) instead of a required `end_time` field, and SHALL display field-level validation errors without clearing entered form values.

#### Scenario: Create session with start time and hours
- **WHEN** an administrator enters `session_date`, `start_time` (`09:30`), and `duration_hours` (`1.5`) and saves
- **THEN** `POST /api/v1/batches/{id}/sessions` is sent with `start_time` and `duration_hours` (without requiring `end_time`) and the dialog closes on success

#### Scenario: Create session with start time and no hours
- **WHEN** an administrator enters `session_date` and `start_time` and leaves `duration_hours` blank
- **THEN** the form validates and creates the session with `duration_hours` omitted

#### Scenario: Invalid duration hours
- **WHEN** an administrator enters `0` or a negative number or more than `24` in `duration_hours`
- **THEN** an inline validation error is shown and the request is not sent
