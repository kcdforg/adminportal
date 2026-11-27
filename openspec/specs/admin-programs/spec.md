# admin-programs Specification

## Purpose
This document covers how administrators maintain training programs offered by the organization. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: ADM-PRG-001 Browse programs
The system SHALL satisfy this requirement: An authorized administrator can view and search the program catalogue.

Actor: Administrators with program-view access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The list shows each program’s identifying details and current status.
- **THEN** Search and filters return matching programs and support an empty state.
- **THEN** Selecting a program opens its details.

### Requirement: ADM-PRG-002 Create and edit programs
The system SHALL satisfy this requirement: An authorized administrator can create a program and update its supported details.

Actor: Administrators with program-management access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Required fields and validation rules are clear before saving.
- **THEN** Invalid input is identified without losing entered information.
- **THEN** Successful changes are confirmed and visible in the program list and detail view.

### Requirement: ADM-PRG-003 Manage program status
The system SHALL satisfy this requirement: An authorized administrator can change a program’s status according to the agreed lifecycle.

Actor: Administrators with program-management access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Only allowed statuses and transitions can be selected.
- **THEN** The result is reflected consistently in program and batch views.
- **THEN** Users are warned when a status change affects existing batches or enrollments.
