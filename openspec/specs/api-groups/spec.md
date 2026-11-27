# api-groups Specification

## Purpose
This document defines the expected groups behavior provided by the API. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: API-GRP-001 Browse groups
The system SHALL satisfy this requirement: A member browses groups they are allowed to discover or access.

Actor: member-portal users.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-002 View group details
The system SHALL satisfy this requirement: A member opens a group record they are authorized to see.

Actor: member-portal users.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-003 Create group
The system SHALL satisfy this requirement: An eligible administrator or manager creates a group.

Actor: Group managers and administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-004 Update group
The system SHALL satisfy this requirement: An eligible administrator or manager changes the supported details of an existing group.

Actor: Group managers and administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-005 Browse group categories
The system SHALL satisfy this requirement: An administrator views the categories used to organize groups.

Actor: Authorized administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-006 Manage group categories
The system SHALL satisfy this requirement: An administrator creates or maintains group categories using the supported operations.

Actor: Authorized administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-007 Request to join group
The system SHALL satisfy this requirement: A member requests group membership where the group permits joining.

Actor: Members and group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-008 Leave group
The system SHALL satisfy this requirement: An existing member leaves a group where permitted.

Actor: Members and group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-009 Manage group membership
The system SHALL satisfy this requirement: An eligible group manager reviews or changes group membership using the supported operations.

Actor: Members and group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-010 Find eligible group member candidates
The system SHALL satisfy this requirement: An eligible group manager browses candidates for group membership.

Actor: Group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-011 Change group member role
The system SHALL satisfy this requirement: An eligible group manager changes a member’s role subject to group role permissions.

Actor: Group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-012 Restrict direct group joining to parents
The system SHALL satisfy this requirement: The direct group join operation rejects callers who fail parent eligibility requirements.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-013 Restrict direct joining to active groups
The system SHALL satisfy this requirement: The direct group join operation rejects inactive or archived groups.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-014 Restrict direct joining to public groups
The system SHALL satisfy this requirement: The direct group join operation rejects groups whose visibility is not public.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-015 Reject banned group member rejoining
The system SHALL satisfy this requirement: The direct group join operation rejects an existing banned membership.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-016 Reject duplicate active group membership
The system SHALL satisfy this requirement: The direct group join operation rejects an existing active membership.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-017 Reactivate eligible former group membership
The system SHALL satisfy this requirement: The direct group join operation reactivates an existing nonactive, nonbanned membership and assigns the member role.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-018 Validate member ID when adding group member
The system SHALL satisfy this requirement: The add-member operation requires a positive integer member identifier.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-019 Validate role when adding group member
The system SHALL satisfy this requirement: The add-member operation accepts owner, admin, moderator or member as member role.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-020 Authorize assigned group role
The system SHALL satisfy this requirement: A group manager can assign only roles they are permitted to grant.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-021 Require active profile when adding group member
The system SHALL satisfy this requirement: The add-member operation rejects a target without an active member account.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-022 Reject banned target on group add
The system SHALL satisfy this requirement: The add-member operation rejects a banned existing membership.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-023 Reactivate eligible group membership on add
The system SHALL satisfy this requirement: The add-member operation reactivates an existing nonactive, nonbanned membership with the requested role.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-033 Restrict group creation to administrators
The system SHALL satisfy this requirement: The system requires group-administrator permission to create a group.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-034 Require active group category
The system SHALL satisfy this requirement: If a category is supplied for a new group, the system rejects categories that do not exist or are inactive.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-026 Validate initial group owner
The system SHALL satisfy this requirement: If an initial owner is supplied, the system requires an active member profile with an enabled member login.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-027 Default new group visibility to public
The system SHALL satisfy this requirement: The system sets a new group to public visibility when visibility is omitted.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-028 Create group as active
The system SHALL satisfy this requirement: The system stores newly created groups with active status.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-029 Assign initial group owner
The system SHALL satisfy this requirement: When an initial owner is supplied, the system creates an active owner membership for that profile.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-030 Restrict direct group joining to parents
The system SHALL satisfy this requirement: Only authenticated parent accounts can join groups directly.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-031 Allow direct joining of active public groups
The system SHALL satisfy this requirement: Direct joining is rejected for inactive groups or groups whose visibility is not public.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-032 Reject joining when banned
The system SHALL satisfy this requirement: A banned group member cannot join the group directly.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-024 Reject duplicate active membership
The system SHALL satisfy this requirement: The system rejects joining a group when the requester already has an active membership.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-GRP-025 Restore prior group membership
The system SHALL satisfy this requirement: When an eligible former member joins again, the system reactivates their existing membership with member role.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
