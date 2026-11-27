## ADDED Requirements

### Requirement: NFR-AVL-001 Availability, backup and recovery objectives
The system SHALL satisfy this requirement: Availability expectation, database and file backup schedule, retention, restore test, and recovery objectives (RPO/RTO) shall be defined.

Rationale: `DEPLOYMENT.md` says to take a backup before migrations and describes cutover/rollback, but no schedule, retention or restore procedure exists.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** **TBD — requires approval**; a restore drill passes within the approved objectives.
