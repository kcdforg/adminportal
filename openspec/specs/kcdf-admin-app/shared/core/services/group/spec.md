# Group Specification

## Purpose
Defines the externally observable request and response contract of the admin `group` service.

## Requirements

### Requirement: ADM-CORE-SVC-GRP-001 — Manage groups and categories
The group service SHALL manage group records, categories and category status.

#### Scenario: Service operation
- **WHEN** an authorized screen performs a group or category operation
- **THEN** the matching group/category endpoint receives the operation values

### Requirement: ADM-CORE-SVC-GRP-002 — Manage group membership
The group service SHALL list, search, add, remove and ban group members.

#### Scenario: Service operation
- **WHEN** an authorized user performs a membership operation
- **THEN** the group-membership endpoint receives the group, member and optional role values

### Requirement: ADM-CORE-SVC-GRP-003 — Manage group content
The group service SHALL retrieve content collections for posts, polls and events in a selected group.

#### Scenario: Service operation
- **WHEN** a group screen requests a content resource
- **THEN** the selected group content endpoint is called and its list is returned
