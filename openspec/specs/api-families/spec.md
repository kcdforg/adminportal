# api-families Specification

## Purpose
This document defines the expected families behavior provided by the API. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: API-FAM-001 Browse families as administrator
The system SHALL satisfy this requirement: An administrator browses family records within the administration application.

Actor: Administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-002 View family details
The system SHALL satisfy this requirement: An eligible user opens a family record; member access is restricted to their own family.

Actor: Administrators and eligible family members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-003 Create family
The system SHALL satisfy this requirement: An elevated administrator creates a family record.

Actor: Elevated administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-004 Update family
The system SHALL satisfy this requirement: An elevated administrator or the family’s primary member updates permitted family details. Family status changes must follow the approved policy.

Actor: Elevated administrators and primary family members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-005 Add family member association
The system SHALL satisfy this requirement: An eligible user links a member to a family within the supported permissions.

Actor: Authorized family managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-006 Update family member association
The system SHALL satisfy this requirement: An eligible user changes a supported association between an existing member and a family.

Actor: Authorized family managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-019 Restrict family creation to elevated administrators
The system SHALL satisfy this requirement: The system permits family creation only for an elevated administrator.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-007 Reject duplicate family codes
The system SHALL satisfy this requirement: The system rejects creation when the submitted family code already exists.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-008 Create family with active status
The system SHALL satisfy this requirement: A newly created family is saved with active status.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-009 Create optional family address
The system SHALL satisfy this requirement: The system creates an address record when a nonempty address is provided during family creation.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-010 Restrict family membership addition
The system SHALL satisfy this requirement: Only elevated administrators can add a member to a family through the family-members creation operation.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-011 Validate family relationship type
The system SHALL satisfy this requirement: The system accepts father, mother, guardian or child as the relationship type when adding a family member.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-012 Validate family member role
The system SHALL satisfy this requirement: The system accepts primary, normal or student as the role when adding a family member.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-013 Reject duplicate active family membership
The system SHALL satisfy this requirement: The system rejects addition of a profile that is already an active member of the family.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-014 Limit active primary family member
The system SHALL satisfy this requirement: The system rejects assigning a second active primary member to the same family.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-015 Reactivate removed family membership
The system SHALL satisfy this requirement: When a removed membership exists, adding that profile restores the membership to active instead of inserting another membership.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-016 Restrict family member updates
The system SHALL satisfy this requirement: The system requires family edit access before updating a family member.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-017 Prevent duplicate member email on family update
The system SHALL satisfy this requirement: The system rejects an email already assigned to a different member profile.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-FAM-018 Soft-remove family membership
The system SHALL satisfy this requirement: Removing a family member changes the membership status to removed rather than deleting the row.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
