# Role Access Specification

## Purpose
Defines role-based access to protected admin screens.

## Requirements

### Requirement: ADM-CORE-GRD-ROL-001 — Enforce route role policy
The role guard SHALL allow only roles declared for a route and show permission denial feedback otherwise.

#### Scenario: Observable contract
- **WHEN** a signed-in admin activates a role-restricted route
- **THEN** an allowed role proceeds while any other role is redirected to the dashboard with a warning
