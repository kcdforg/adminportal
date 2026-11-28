# Error Handling Specification

## Purpose
Defines retry, session-expiry and user feedback behavior for admin HTTP errors.

## Requirements

### Requirement: ADM-CORE-INT-ERR-001 — Recover from expired authentication
The error interceptor SHALL refresh an expired session for eligible requests and retry only the original authorized request after successful refresh.

#### Scenario: Observable contract
- **WHEN** an eligible request receives 401 and a refresh token exists
- **THEN** the session is refreshed and the request is retried; failed refresh clears the session and returns to login

### Requirement: ADM-CORE-INT-ERR-002 — Communicate HTTP failures
The error interceptor SHALL provide distinct visible feedback for permission, missing-resource and server failures while preserving the original error for callers.

#### Scenario: Permission, not found and server errors
- **WHEN** a request returns 403, 404, or a server error
- **THEN** the user receives the matching feedback and the caller still receives the failed request result
