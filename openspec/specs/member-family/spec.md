# member-family Specification

## Purpose
This document covers the family information a signed-in member can view in the member portal. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: MEM-FAM-001 View family information
The system SHALL satisfy this requirement: A member can view the family information and relationships they are permitted to access.

Actor: Signed-in members linked to a family.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The portal identifies the member’s family and the family members visible to them.
- **THEN** Relationship details are presented in a clear and respectful way.
- **THEN** A member cannot view another family’s information.
- **THEN** Missing family information is handled as an empty or unavailable state, not as another family’s data.

### Requirement: MEM-FAM-002 Request a family information change
The system SHALL satisfy this requirement: A member can identify how to request a correction when family information is incomplete or incorrect.

Actor: Signed-in members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The portal provides a clear next step for requesting a correction.
- **THEN** The portal does not imply a change was saved unless the member has an approved editing capability.
