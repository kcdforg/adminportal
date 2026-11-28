# Payment Report Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/features/reports/payment-report/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: UI-ADM-029-01 Payment Report: Screen structure
The system SHALL satisfy this requirement: The payment report screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Payment Report; Total Collected; Transactions).
### Requirement: UI-ADM-029-02 Payment Report: Input controls
The system SHALL satisfy this requirement: The payment report screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: date_from (input); date_to (input); payment_type (select); status (select).
### Requirement: UI-ADM-029-03 Payment Report: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Export CSV; Generate.
### Requirement: UI-ADM-029-04 Payment Report: Conditional UI states
The system SHALL satisfy this requirement: The payment report screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; indicates when an action is unavailable.
### Requirement: ADM-RPT-001 View attendance report
The system SHALL satisfy this requirement: An administrator can open the attendance report page and request attendance data for a selected batch and optional date range.

Actor: Administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The attendance report screen is available to authorized administrators.
- **THEN** The user can select a batch and optionally a date range or similar filters.
- **THEN** The report displays attendance data in a readable table or summary format.
- **THEN** The user can export the attendance report if the report flow supports CSV output.
- **THEN** If the report cannot be generated, the system shows a clear error message instead of failing silently.
### Requirement: ADM-RPT-002 View payment report
The system SHALL satisfy this requirement: An administrator can open the payment report page and request payment-reporting data for the relevant scope.

Actor: Administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The payment report screen is available to authorized administrators.
- **THEN** The user can apply the relevant date or grouping filters for payment review.
- **THEN** The report displays payment totals or transaction details in a readable format.
- **THEN** The user can review the result without needing to navigate away from the page.
- **THEN** Errors in loading or generating the report are surfaced clearly to the user.
### Requirement: ADM-RPT-003 View enrollment report
The system SHALL satisfy this requirement: An administrator can open the enrollment report page and request enrollment data for the selected reporting scope.

Actor: Administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The enrollment report screen is available to authorized administrators.
- **THEN** The user can apply filters relevant to the enrollment view, such as batch or date ranges where applicable.
- **THEN** The report output is displayed clearly for review and analysis.
- **THEN** Export actions, if enabled, use the current visible report data.
- **THEN** If the reporting request fails, the system shows a clear error and keeps the user on the page.
### Requirement: ADM-RPT-004 Handle report errors gracefully
The system SHALL satisfy this requirement: Report generation failures and invalid filter values must be handled in a user-friendly way.

Actor: Administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Missing or invalid selection parameters are flagged before or during the request.
- **THEN** report-generation failures show a clear message to the user.
- **THEN** The page remains usable after a failed request so the user can retry or adjust filters.
- **THEN** The system does not expose raw backend errors unless they are appropriate for the current user role and context.
