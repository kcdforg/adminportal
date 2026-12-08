# Batch List Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/features/batches/batch-list/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: ADM-BAT-001 Browse and view batches
The system SHALL satisfy this requirement: An authorized administrator can review batches and open a batch to see its program, schedule, status, and membership.

Actor: Administrators with batch-view access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The list supports finding batches by relevant program, status, or search criteria.
- **THEN** A batch detail view shows its key information and associated members.
- **THEN** Empty results and unavailable records have clear states.
### Requirement: ADM-BAT-002 Create and update batches
The system SHALL satisfy this requirement: An authorized administrator can create a batch and update its supported details.

Actor: Administrators with batch-management access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user selects a valid program for the batch.
- **THEN** Required schedule and identifying information are validated.
- **THEN** Invalid data is not saved and remains available for correction.
- **THEN** Successful changes are confirmed and reflected in the batch views.
### Requirement: ADM-BAT-003 Review batch membership
The system SHALL satisfy this requirement: An authorized administrator can review the members enrolled in a batch.

Actor: Administrators with batch-view access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The membership list identifies each enrolled person and relevant enrollment status.
- **THEN** The displayed membership reflects the current enrollment records.
- **THEN** Access is limited to users permitted to view the batch.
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

### Requirement: ADM-BAT-010 Flexible batch list display
The batch list screen SHALL display each batch's `schedule_type` (`Flexible` or `Fixed`) and SHALL render `—` when `start_date` is `null`.

#### Scenario: Flexible batch with no start date in list
- **WHEN** the batch list includes an `upcoming` flexible batch whose `start_date` is `null`
- **THEN** the Start Date column displays `—` and the schedule type is shown without formatting errors

#### Scenario: Non-elevated admin access denied
- **WHEN** a user without `super_admin` or `program_manager` role attempts to open `/batches`
- **THEN** access is blocked by `roleGuard`
