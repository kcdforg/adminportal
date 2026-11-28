# Enrollment List Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/features/enrollments/enrollment-list/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: ADM-ENR-001 Browse and review enrollments
The system SHALL satisfy this requirement: An authorized administrator can browse enrollments and review an enrollment’s member, batch, and status.

Actor: Administrators with enrollment-view access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The list can be narrowed using supported filters.
- **THEN** Each result clearly identifies the member, family, batch, and enrollment state where available.
- **THEN** Empty results and missing records are handled clearly.
### Requirement: ADM-ENR-002 Enroll a family member
The system SHALL satisfy this requirement: An authorized administrator can enroll an eligible family member in a batch.

Actor: Administrators with enrollment-management access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user selects a valid member and eligible batch.
- **THEN** Ineligible or duplicate enrollment is prevented with an explanation.
- **THEN** Successful enrollment is confirmed and appears in relevant member and batch views.
### Requirement: ADM-ENR-003 Cancel an enrollment
The system SHALL satisfy this requirement: An authorized administrator can cancel an enrollment when cancellation is permitted.

Actor: Administrators with enrollment-management access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user can distinguish active from cancelled enrollments.
- **THEN** The system applies the agreed cancellation policy and confirms the outcome.
- **THEN** A failed cancellation does not appear successful.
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
