# Authentication Specification

## Purpose
Defines the admin portal authentication service contract.

## Requirements

### Requirement: ADM-CORE-SVC-AUT-001 — Authenticate and end an admin session
The authentication service SHALL sign in, refresh, retrieve the current user, log out and clear session state through the configured API.

#### Scenario: Observable contract
- **WHEN** the caller performs a login, refresh, current-user lookup or logout operation
- **THEN** the corresponding API operation updates session state and navigation consistently
