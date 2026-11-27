# api-group-events Specification

## Purpose
This document defines the expected group events behavior provided by the API. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: API-EVT-001 Create group event
The system SHALL satisfy this requirement: A group manager with the required permissions creates an event for a group.

Actor: Group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-002 Update group event
The system SHALL satisfy this requirement: A permitted group manager edits an existing event, subject to system validations.

Actor: Group managers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-003 Register for an event
The system SHALL satisfy this requirement: An eligible group member registers for a published group event when registration is available.

Actor: Active group members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-004 View own event registration
The system SHALL satisfy this requirement: An eligible member checks their own event registration status.

Actor: Registered group members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-005 Cancel own event registration
The system SHALL satisfy this requirement: A registered group member can cancel their own active event registration when cancellation is permitted.

Actor: Registered group members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-006 Validate event dates
The system SHALL satisfy this requirement: An event must have valid start and end dates, and its end time must be later than its start time.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-007 Validate event capacity
The system SHALL satisfy this requirement: When a capacity is supplied, it must be a positive whole number.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-008 Require active membership to register
The system SHALL satisfy this requirement: Only active group members may register for a group event.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-009 Reject registration for unavailable events
The system SHALL satisfy this requirement: Members cannot register for unpublished events or events that have already started.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-010 Prevent duplicate active registrations
The system SHALL satisfy this requirement: A member cannot hold duplicate active registrations for the same event.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-011 Enforce event registration capacity
The system SHALL satisfy this requirement: Registration is unavailable once an event’s capacity has been reached.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-012 Reactivate cancelled registrations
The system SHALL satisfy this requirement: If a member registers again after cancelling, the system restores the existing registration rather than creating a duplicate.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-EVT-013 Cancel only own active registration
The system SHALL satisfy this requirement: Cancelling an event registration changes only the requesting member’s active registration to cancelled.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
