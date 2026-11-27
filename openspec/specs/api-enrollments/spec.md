# api-enrollments Specification

## Purpose
This document describes the rules for creating, viewing, and cancelling program enrollments. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: API-ENR-001 List enrollments
The system SHALL satisfy this requirement: An authorized user can retrieve a paginated list of enrollments within their permitted scope.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Results include the relevant enrollment and status information.
- **THEN** Page size and page number are validated and bounded.
- **THEN** An empty result set is returned as a valid outcome.
- **THEN** Non-administrators see only enrollments they are allowed to access.

### Requirement: API-ENR-002 Create enrollment
The system SHALL satisfy this requirement: An authorized administrator or eligible primary family member can enroll an eligible family member in a batch.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The family, member, and batch must be valid and associated as required.
- **THEN** The member must be eligible for the selected batch.
- **THEN** Duplicate enrollment is rejected.
- **THEN** A batch that is not open for enrollment cannot accept a new enrollment.
- **THEN** When a capacity limit applies, enrollment is rejected once the limit is reached.
- **THEN** A successful enrollment records the applicable fee and initial payment state.

### Requirement: API-ENR-003 Cancel enrollment
The system SHALL satisfy this requirement: An authorized administrator or eligible primary family member can cancel an enrollment when cancellation is permitted.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** A user may view and cancel only enrollments within their permitted scope.
- **THEN** An already-cancelled enrollment cannot be cancelled again.
- **THEN** The system clearly confirms success or explains why cancellation was rejected.

### Requirement: API-ENR-004 Require enrollment details
The system SHALL satisfy this requirement: Creating an enrollment requires a family, member, and batch to be identified.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ENR-005 Authorize enrollment creation
The system SHALL satisfy this requirement: Enrollment creation is limited to administrators or an eligible primary member of the specified family.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ENR-006 Verify family membership
The system SHALL satisfy this requirement: The selected member must have an active relationship with the specified family.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ENR-007 Restrict batch eligibility
The system SHALL satisfy this requirement: Only batches open for enrollment may accept new enrollments.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ENR-008 Prevent duplicate enrollment
The system SHALL satisfy this requirement: A member cannot have more than one active enrollment in the same batch.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ENR-009 Enforce batch capacity
The system SHALL satisfy this requirement: When a batch capacity is defined, the system rejects enrollment after the capacity is reached.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ENR-010 Initialize enrollment payment state
The system SHALL satisfy this requirement: A new enrollment records the applicable program fee and an initial unpaid payment state.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ENR-011 Limit enrollment visibility
The system SHALL satisfy this requirement: Non-administrators can list only enrollments associated with a family they are permitted to access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ENR-012 Authorize enrollment detail
The system SHALL satisfy this requirement: Enrollment details are available only to an administrator, an eligible primary family member, or the enrolled member.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ENR-013 Authorize enrollment cancellation
The system SHALL satisfy this requirement: Cancellation is limited to an administrator or an eligible primary member of the enrollment’s family.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ENR-014 Reject repeat cancellation
The system SHALL satisfy this requirement: An enrollment already marked as cancelled cannot be cancelled again.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ENR-015 Bound enrollment pagination
The system SHALL satisfy this requirement: Enrollment listing supports pagination with a page size between 1 and 100.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
