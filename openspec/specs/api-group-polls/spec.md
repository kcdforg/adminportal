# api-group-polls Specification

## Purpose
This document defines the expected group polls behavior provided by the API. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: API-POL-001 Create group poll
The system SHALL satisfy this requirement: A permitted group manager creates a poll with options and voting settings.

Actor: Group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-002 Update or publish group poll
The system SHALL satisfy this requirement: A permitted group manager maintains or publishes a poll subject to supported status and voting rules.

Actor: Group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-003 Cast or change vote
The system SHALL satisfy this requirement: An active group member votes on a published poll using the allowed option or options.

Actor: Active group members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-004 View poll results
The system SHALL satisfy this requirement: A permitted participant can request poll results subject to the poll’s visibility rules.

Actor: Eligible group participants.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-005 Validate poll option count
The system SHALL satisfy this requirement: The system must require between 2 and 10 options when a poll is created or its options are updated.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-006 Validate individual poll options
The system SHALL satisfy this requirement: The system must reject poll option labels that are empty or longer than 255 characters.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-007 Require active membership to vote
The system SHALL satisfy this requirement: The system must reject poll votes from users who are not active members of the group.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-008 Reject voting on closed polls
The system SHALL satisfy this requirement: The system must reject votes on unpublished polls or polls whose closing time has passed.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-009 Validate selected vote options
The system SHALL satisfy this requirement: The system must reject empty selections, invalid selected poll options, and multiple selections when multiple voting is disabled.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-010 Enforce vote-change setting
The system SHALL satisfy this requirement: The system must reject a replacement vote when the poll does not permit vote changes.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-011 Restrict poll results visibility
The system SHALL satisfy this requirement: The system must withhold results from a non-settings-manager who has not voted when early results are disabled and the poll has not closed.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-012 Prevent editing polls after voting
The system SHALL satisfy this requirement: The system must reject changes to a poll after any vote has been recorded.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-POL-013 Count poll responses by option
The system SHALL satisfy this requirement: The system must count selected selected poll options and return the total number of voting members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
