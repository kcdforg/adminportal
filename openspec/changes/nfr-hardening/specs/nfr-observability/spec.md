## ADDED Requirements

### Requirement: NFR-OBS-001 Security-event logging
The system SHALL satisfy this requirement: Login success/failure, logout, token refresh failure and password changes shall be logged with time, account and source.

Rationale: `api/auth/*` neither calls `logActivity` nor a logger.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Each event creates a retrievable record; retention **TBD — requires approval**.

### Requirement: NFR-OBS-004 Operational monitoring
The system SHALL satisfy this requirement: A health/readiness check and deployment-failure notification shall be defined.

Rationale: `api-backend-php/api/health/` is an empty directory and no route is registered; deployment is by webhook script.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** **TBD — requires approval.**
