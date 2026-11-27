# api-programs Specification

## Purpose
This document describes the program-management capabilities exposed through the system API. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: API-PRG-001 Browse programs
The system SHALL satisfy this requirement: An authorized user can retrieve a list of programs and narrow the results using supported filters.

Actor: Authenticated users with program-view access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The response contains a consistent list and pagination information.
- **THEN** Supported filters are applied consistently to both the displayed results and total count.
- **THEN** An empty result set is returned as a valid outcome.
- **THEN** The product defines which program statuses are visible to each type of user.

### Requirement: API-PRG-003 Create program
The system SHALL satisfy this requirement: An authorized administrator can create a program by supplying the required program information.

Actor: Administrators with program-management permission.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Required values and allowed formats are defined and validated.
- **THEN** A successful request creates one program and returns its identifying information.
- **THEN** Invalid input does not create a partial program and is reported clearly.
- **THEN** Users without permission cannot create programs.

### Requirement: API-PRG-004 Update program
The system SHALL satisfy this requirement: An authorized administrator can update the supported information for an existing program.

Actor: Administrators with program-management permission.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Only supported fields can be changed through this operation.
- **THEN** A missing program is reported as not found.
- **THEN** Invalid updates are rejected without partially changing the record.
- **THEN** Users without permission cannot update programs.

### Requirement: API-PRG-005 Change program status
The system SHALL satisfy this requirement: An authorized administrator can change a program’s lifecycle status.

Actor: Administrators with program-management permission.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Only defined statuses and allowed status transitions are accepted.
- **THEN** A missing program or invalid transition is reported clearly.
- **THEN** The updated status is returned or can be retrieved immediately after the change.
- **THEN** Status changes do not silently modify unrelated program information.
