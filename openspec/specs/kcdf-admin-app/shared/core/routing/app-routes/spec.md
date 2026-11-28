# App Routes Specification

## Purpose
Defines lazy route availability, redirects, and role-aware route protection for the admin portal.

## Requirements

### Requirement: ADM-CORE-RTE-001 — Protect admin routes
The admin route configuration SHALL protect authenticated areas and redirect unknown destinations to the approved landing route.

#### Scenario: Observable contract
- **WHEN** a user opens a protected, disallowed, or unknown route
- **THEN** the configured guard admits the request or redirects the user to the login/dashboard destination
