# Notifications Specification

## Purpose
Define the behavior and observable acceptance scenarios for `api-backend-php/notifications/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: API-NOT-001 Read own notifications
The system SHALL satisfy this requirement: An authenticated user retrieves notifications belonging to their account.

Actor: Authenticated users.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
### Requirement: API-NOT-002 Mark notification as read
The system SHALL satisfy this requirement: An authenticated user marks an eligible notification as read.

Actor: Authenticated users.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
### Requirement: API-NOT-003 Archive notification
The system SHALL satisfy this requirement: An authenticated user archives an eligible notification.

Actor: Authenticated users.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
### Requirement: API-NOT-004 Send direct notification
The system SHALL satisfy this requirement: An authorized sender can submit a direct notification through the system send operation.

Actor: Authorized notification senders.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
### Requirement: API-NOT-005 Broadcast notifications
The system SHALL satisfy this requirement: A privileged sender may submit a notification broadcast to a selected audience through the system broadcast operation.

Actor: Privileged notification senders.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
### Requirement: API-NOT-006 Support notification sending from the admin portal
The system SHALL satisfy this requirement: The system must support direct and broadcast notification requests from the administration portal using a consistent request contract.

Actor: Authorized administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Direct and broadcast requests use a clearly defined set of required fields and recipient rules.
- **THEN** The portal and service agree on the request shape and the expected success or failure response.
- **THEN** A send action is not shown as successful unless the system accepts it.
