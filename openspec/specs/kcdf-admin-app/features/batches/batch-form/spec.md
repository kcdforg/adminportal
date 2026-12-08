# Batch Form Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/features/batches/batch-form/spec.md` so changes remain traceable across the affected applications.
## Requirements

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

### Requirement: ADM-BAT-008 Flexible batch creation
The batch creation screen SHALL provide a `schedule_type` selector defaulting to `flexible` (`Flexible` or `Fixed repeating`), SHALL require only `batch_name`, `program_id`, and `trainer_id`, SHALL treat `start_date`, `end_date`, `schedule_days`, `start_time`, and `end_time` as optional, SHALL allow `end_date` equal to or after `start_date`, and SHALL display field-level validation errors returned by the client or API.

#### Scenario: Create a flexible batch with no dates or times
- **WHEN** an elevated administrator fills in `batch_name`, `program_id`, and `trainer_id` with `schedule_type` set to `flexible` and leaves dates and times blank
- **THEN** submitting the form sends `POST /api/v1/batches` without date/time fields and succeeds

#### Scenario: Validation error surfaced to user
- **WHEN** the user enters an `end_date` before `start_date`, pairs only one of `start_time`/`end_time`, or receives `VALIDATION_FAILED` from the API
- **THEN** the form displays the specific field validation message(s) without losing the entered form values

#### Scenario: Non-elevated admin access denied
- **WHEN** a user without `super_admin` or `program_manager` role attempts to open `/batches/new`
- **THEN** access is blocked by `roleGuard`
