# Attendance Specification

## Purpose
Defines the externally observable request and response contract of the admin `attendance` service.

## Requirements

### Requirement: ADM-CORE-SVC-ATT-001 — Load session attendance
The attendance service SHALL retrieve attendance records for a selected session.

#### Scenario: Service operation
- **WHEN** the attendance screen selects a session
- **THEN** that session attendance is returned

### Requirement: ADM-CORE-SVC-ATT-002 — Save attendance records
The attendance service SHALL save a session attendance collection or update an attendance record using the supplied values.

#### Scenario: Service operation
- **WHEN** an authorized user saves session attendance
- **THEN** the attendance endpoint receives the selected record identities and status values
