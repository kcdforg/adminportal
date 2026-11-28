# Session Specification

## Purpose
Defines the externally observable request and response contract of the admin `session` service.

## Requirements

### Requirement: ADM-CORE-SVC-SES-001 — Manage sessions
The session service SHALL list sessions by batch, retrieve, create, update and lock sessions.

#### Scenario: Service operation
- **WHEN** an authorized screen performs a session operation
- **THEN** the corresponding session endpoint receives the operation inputs and returns its response
