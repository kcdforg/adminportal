# Maintainability Specification

## Purpose
Define the behavior and observable acceptance scenarios for `common/nfr/maintainability/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: NFR-MNT-001 Versioned database migrations
The system SHALL satisfy this requirement: Schema changes after the baseline schema shall be delivered as dated SQL migration files.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Each post-baseline schema change has a file under `database/migrations/`.
### Requirement: NFR-MNT-002 Backend test scripts and deployment procedure
The system SHALL satisfy this requirement: The backend shall have repeatable verification scripts and a documented deployment/rollback procedure.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The scripts in `tests/` run against a disposable database as documented in `DEPLOYMENT.md`; deployment is serialized by a lock.
