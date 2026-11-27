## ADDED Requirements

### Requirement: NFR-PRF-002 Performance targets
The system SHALL satisfy this requirement: Under an approved reference workload, the listed operations shall meet approved response-time thresholds.

Rationale: No targets, workload or concurrency expectations exist. Recommendation only: start by measuring list endpoints (families, enrollments, reports) before choosing numbers.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** **TBD — requires approval** (operations, workload, thresholds).

### Requirement: NFR-PRF-003 Query support for common filters
The system SHALL satisfy this requirement: Columns used for filtering and joins on large lists shall be reviewed for indexes.

Rationale: Activity logs have indexes (`schema.sql:575-577`); other tables were not reviewed.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Query-plan review of agreed list/report queries with agreed data volume. Volume: **TBD**.
