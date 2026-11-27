# member-profile Specification

## Purpose
This document describes the member’s profile and account information in the member portal. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: MEM-PRO-001 View own profile
The system SHALL satisfy this requirement: A member can view their own profile and relevant account information.

Actor: Signed-in members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The portal displays only information associated with the signed-in member.
- **THEN** Missing optional profile details do not prevent the rest of the profile from loading.
- **THEN** The member can distinguish profile information from account credentials.

### Requirement: MEM-PRO-002 Update profile information
The system SHALL satisfy this requirement: A member can update profile fields that the organization permits members to maintain.

Actor: Signed-in members, where self-service updates are permitted.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The portal makes editable and read-only information clear.
- **THEN** Required fields and accepted formats are validated.
- **THEN** A successful change is confirmed; a failed change does not appear successful.
