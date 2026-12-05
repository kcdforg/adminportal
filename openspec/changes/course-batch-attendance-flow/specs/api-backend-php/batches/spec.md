## ADDED Requirements

### Requirement: API-BAT-010 Member course list
`GET /api/v1/me/courses` SHALL return enrollments with program, batch and student for active members of families in which the caller is currently an active member, regardless of family role, and SHALL exclude other families' data.

#### Scenario: Family scoped
- **WHEN** an authenticated member calls the endpoint
- **THEN** only enrollments of that family's members are returned

### Requirement: API-BAT-011 Member batch classes with attendance
`GET /api/v1/me/batches/{id}/sessions?student_id=` SHALL return completed sessions of the batch with the student's attendance status, and SHALL return 403 unless the caller and student are active members of the enrollment's family and the student is enrolled in the batch.

#### Scenario: Forbidden
- **WHEN** the student is not a family member enrolled in the batch
- **THEN** the response is 403
