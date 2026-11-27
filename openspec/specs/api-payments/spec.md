# api-payments Specification

## Purpose
This document defines the expected payments behavior provided by the API. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: API-PAY-001 Browse payments
The system SHALL satisfy this requirement: An accounts administrator browses payment records and applies available filters.

Actor: Accounts administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-002 View payment details
The system SHALL satisfy this requirement: An accounts administrator opens a payment record to inspect its details.

Actor: Accounts administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-003 Record payment
The system SHALL satisfy this requirement: An accounts administrator enters a family payment and submits it for recording. For class fees, the payment is associated with an enrollment and its totals are recalculated.

Actor: Accounts administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-004 Update payment
The system SHALL satisfy this requirement: The system permits eligible users to update existing payment records.

Actor: Authorized accounts users.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-005 Validate payment creation input
The system SHALL satisfy this requirement: The payment creation operation validates its input before creating a payment.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-006 Restrict payment creation to accounts administrators
The system SHALL satisfy this requirement: The payment creation operation rejects callers who fail isAccountsAdmin.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-007 Require active family for payment
The system SHALL satisfy this requirement: The payment creation operation verifies that the associated family is active.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-008 Validate payment enrollment family
The system SHALL satisfy this requirement: When enrollment_id is supplied, the payment creation operation verifies the enrollment belongs to the specified family.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-009 Set payment completion timestamp
The system SHALL satisfy this requirement: The payment creation operation sets paid_at when the submitted status is completed; otherwise it stores null.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-010 Recalculate enrollment after payment creation
The system SHALL satisfy this requirement: When the payment is associated with an enrollment, the creation operation recalculates that enrollment within the payment transaction.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-011 Restrict payment updates to accounts administrators
The system SHALL satisfy this requirement: The payment update operation rejects callers who fail isAccountsAdmin.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-012 Reject updates to noneditable payments
The system SHALL satisfy this requirement: The payment update operation checks that the payment is editable before and within its update transaction.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PAY-013 Recalculate enrollment after payment update
The system SHALL satisfy this requirement: The payment update operation recalculates the linked enrollment when present.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
