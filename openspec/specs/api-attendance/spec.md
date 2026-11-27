# api-attendance Specification

## Purpose
This document defines the expected attendance behavior provided by the API. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: API-ATT-001 Read session attendance
The system SHALL satisfy this requirement: A permitted user can inspect attendance recorded for a selected session.

Actor: Authorized attendance viewers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ATT-002 Record session attendance
The system SHALL satisfy this requirement: A permitted user can record attendance for members of a session’s batch.

Actor: Authorized attendance recorders.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ATT-003 Update an attendance record
The system SHALL satisfy this requirement: A permitted user can correct an existing attendance entry when the session permits editing.

Actor: Authorized attendance editors.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ATT-004 Require attendance record for update
The system SHALL satisfy this requirement: The attendance update operation returns not found when the attendance record does not exist.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ATT-005 Authorize attendance updates
The system SHALL satisfy this requirement: The attendance update operation rejects actors without access to the associated session and batch.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ATT-006 Reject updates to locked attendance
The system SHALL satisfy this requirement: The attendance update operation rejects updates when the associated session has attendance locked.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ATT-007 Require attendance status on update
The system SHALL satisfy this requirement: The attendance update operation requires attendance status in the request.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ATT-008 Restrict attendance status values
The system SHALL satisfy this requirement: The attendance update operation accepts only present, absent, late or excused as attendance status.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ATT-009 Restrict updated attendance fields
The system SHALL satisfy this requirement: Attendance updates may change only the attendance status and remarks.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ATT-010 Record attendance update actor
The system SHALL satisfy this requirement: An attendance update records who made the change and when it was made.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-ATT-011 Recheck lock inside attendance transaction
The system SHALL satisfy this requirement: Session access and lock status are checked again when an attendance change is saved.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
