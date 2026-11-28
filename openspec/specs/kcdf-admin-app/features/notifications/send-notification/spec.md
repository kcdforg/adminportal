# Send Notification Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/features/notifications/send-notification/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: UI-ADM-022-01 Send Notification: Screen structure
The system SHALL satisfy this requirement: The send notification screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Send Notification).
### Requirement: UI-ADM-022-02 Send Notification: Input controls
The system SHALL satisfy this requirement: The send notification screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: target_type (input); target_id (select); title (input); body (textarea); channel (select).
### Requirement: UI-ADM-022-03 Send Notification: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Back; Cancel.
### Requirement: UI-ADM-022-04 Send Notification: Navigation
The system SHALL satisfy this requirement: The user can navigate to related screens from this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user can navigate to the relevant area (/notifications).
### Requirement: UI-ADM-022-05 Send Notification: Conditional UI states
The system SHALL satisfy this requirement: The send notification screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen indicates when an action is unavailable; provides a clear way to move to related screens.
