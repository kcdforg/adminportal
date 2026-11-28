# Authentication Specification

## Purpose
Defines bearer-token attachment for member API requests.

## Requirements

### Requirement: MEM-CORE-INT-AUT-001 — Authorize member API calls
The member auth interceptor SHALL attach the bearer token only to requests targeting the configured application API.

#### Scenario: Observed behavior
- **WHEN** a request is sent while a session exists
- **THEN** same-API requests are authorized and unrelated origins are left unchanged
