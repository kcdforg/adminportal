# member-groups Specification

## Purpose
This document describes how members discover groups and participate in groups they can access. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: MEM-GRP-001 Browse groups
The system SHALL satisfy this requirement: A member can browse groups that are visible or relevant to them.

Actor: Signed-in members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The member can distinguish groups they belong to from groups they may join or request to join.
- **THEN** Group summaries provide enough information to identify each group.
- **THEN** Private or restricted group details are not disclosed to ineligible members.

### Requirement: MEM-GRP-002 View group details
The system SHALL satisfy this requirement: A member can open an accessible group and review its details and available content.

Actor: Members with access to the selected group.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The detail page shows the group’s relevant information and membership state.
- **THEN** The member can access only content permitted by the group’s visibility rules.
- **THEN** Unavailable groups and failed requests produce clear feedback.

### Requirement: MEM-GRP-003 Manage own group membership
The system SHALL satisfy this requirement: A member can request to join or leave a group when the group’s policy permits the action.

Actor: Signed-in members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The available action matches the member’s current membership status.
- **THEN** Pending requests and completed changes are clearly distinguished.
- **THEN** Duplicate or disallowed requests are prevented with a useful explanation.
