# admin-ui-payments Specification

## Purpose
Screen and component behavior for payments in the admin portal. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: UI-ADM-023-01 Payment Form: Screen structure
The system SHALL satisfy this requirement: The payment form screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading.

### Requirement: UI-ADM-023-02 Payment Form: Input controls
The system SHALL satisfy this requirement: The payment form screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: family_id (select); payment_type (select); amount (input); payment_method (select); payment_date (input); reference_number (input); notes (textarea).

### Requirement: UI-ADM-023-03 Payment Form: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Cancel.

### Requirement: UI-ADM-023-04 Payment Form: Conditional UI states
The system SHALL satisfy this requirement: The payment form screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen indicates when an action is unavailable.

### Requirement: UI-ADM-024-01 Payments: Screen structure
The system SHALL satisfy this requirement: The payments screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Payments).

### Requirement: UI-ADM-024-02 Payments: Input controls
The system SHALL satisfy this requirement: The payments screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: Payment Type All Class Fee Donation Event Fee Refund (select); Status All Completed Pending Failed Refunded (select); From Date (input); To Date (input).

### Requirement: UI-ADM-024-03 Payments: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Refund; Record Payment.

### Requirement: UI-ADM-024-04 Payments: Conditional UI states
The system SHALL satisfy this requirement: The payments screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; explains when there is no content to display; supports navigating between pages of results.
