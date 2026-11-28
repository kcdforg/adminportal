# Member Session Specification

## Purpose
Defines restoration, expiry validation and clearing of the current member session.

## Requirements

### Requirement: MEM-CORE-STA-SES-001 — Restore a valid member session
The member session store SHALL expose a session only when the access token exists and has a valid unexpired payload.

#### Scenario: Observed behavior
- **WHEN** the application starts or storage changes
- **THEN** a valid session is available while invalid, malformed or expired state is treated as unauthenticated

### Requirement: MEM-CORE-STA-SES-002 — Persist and clear session data
The member session store SHALL save or remove profile, access token and refresh token state together.

#### Scenario: Session lifecycle
- **WHEN** a successful login is saved or logout clears the session
- **THEN** all persisted member-session values change consistently and exposed signals reflect the new state
