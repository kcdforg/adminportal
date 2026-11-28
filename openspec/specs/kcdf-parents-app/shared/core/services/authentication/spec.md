# Authentication Specification

## Purpose
Defines member login and logout operations through the backend API.

## Requirements

### Requirement: MEM-CORE-SVC-AUT-001 — Authenticate member session
The member auth service SHALL sign in with username and password and persist a successful session before returning it.

#### Scenario: Observed behavior
- **WHEN** valid member credentials are submitted
- **THEN** session state is saved and the authenticated response becomes available to the caller

### Requirement: MEM-CORE-SVC-AUT-002 — End member session
The member auth service SHALL submit the current refresh token to the logout endpoint; the caller SHALL be able to end local access even if the server logout fails.

#### Scenario: Session lifecycle
- **WHEN** the member requests logout
- **THEN** the server logout is attempted and the tabs flow can still clear local session state
