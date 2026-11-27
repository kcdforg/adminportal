# admin-enrollments Specification

## Purpose
This document covers administrator-assisted enrollment and enrollment review. (Migrated from the working requirements; status: draft until approved.)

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
