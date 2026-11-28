# Member Authentication Specification

## Purpose
Defines protected navigation and return-to behavior for member routes.

## Requirements

### Requirement: MEM-CORE-GRD-AUT-001 — Protect member routes
The member auth guard SHALL allow a valid session, otherwise clear stale state and redirect to login with the requested URL.

#### Scenario: Observed behavior
- **WHEN** a member activates a protected child route
- **THEN** a valid session continues and an invalid session returns to login with a return URL
