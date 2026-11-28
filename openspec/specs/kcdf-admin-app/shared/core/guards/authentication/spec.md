# Authentication Specification

## Purpose
Defines authentication-based navigation protection for the admin portal.

## Requirements

### Requirement: ADM-CORE-GRD-AUT-001 — Require an authenticated admin session
The guard SHALL allow an authenticated admin to enter a protected route and redirect an unauthenticated user to login.

#### Scenario: Observable contract
- **WHEN** a user activates a guarded route
- **THEN** an authenticated user proceeds and an unauthenticated user is sent to login
