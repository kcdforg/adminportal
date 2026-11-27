# api-group-posts Specification

## Purpose
This document defines the expected group posts behavior provided by the API. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: API-POST-001 List group announcements
The system SHALL satisfy this requirement: An eligible participant browses announcements visible within their group.

Actor: Group participants.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POST-002 Read group announcement
The system SHALL satisfy this requirement: An eligible participant opens a group announcement they are allowed to view.

Actor: Group participants.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POST-003 Create group announcement
The system SHALL satisfy this requirement: A permitted group manager creates an announcement in a group.

Actor: Group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POST-004 Edit group announcement
The system SHALL satisfy this requirement: A permitted group manager changes an existing announcement.

Actor: Group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POST-005 Archive group announcement
The system SHALL satisfy this requirement: A permitted group manager archives an announcement using the supported system operation.

Actor: Group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PST-005 Restrict content creation to group managers
The system SHALL satisfy this requirement: The system must allow group content creation only for a community administrator or a group owner, admin, or moderator.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PST-006 Reject content creation in inactive groups
The system SHALL satisfy this requirement: The system must reject creation of posts, polls, and events when the group is not active.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PST-007 Validate content titles
The system SHALL satisfy this requirement: The system must reject a missing, empty, or over-255-character group content title.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PST-008 Limit content body length
The system SHALL satisfy this requirement: The system must reject group content bodies longer than 20,000 characters.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PST-009 Restrict unpublished content visibility
The system SHALL satisfy this requirement: The system must exclude draft and archived group content from non-manager list results.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PST-010 Paginate group content listings
The system SHALL satisfy this requirement: The system must limit requested page size to between 1 and 100 items and return pagination metadata.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PST-011 Restrict status changes to settings managers
The system SHALL satisfy this requirement: The system must reject a group content status update unless the actor has group settings-management permission.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PST-012 Archive content instead of deleting
The system SHALL satisfy this requirement: The system must mark group content as archived when an authorized actor requests deletion.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-PST-013 Authorize content editing and archiving
The system SHALL satisfy this requirement: The system must permit content editing and archiving only to a group manager or its eligible creator.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
