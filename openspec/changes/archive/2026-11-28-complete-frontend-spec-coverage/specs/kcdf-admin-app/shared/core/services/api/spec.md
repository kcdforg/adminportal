# Spec Delta

## Purpose

Defines the externally observable request and response contract of the admin `api` service.

## ADDED Requirements

### Requirement: ADM-CORE-SVC-API-001 — Route domain API requests
The API service SHALL send GET, list, POST, PUT, PATCH and DELETE requests to the configured API base URL without interpreting domain rules.

#### Scenario: Service operation
- **WHEN** a caller performs a supported HTTP operation
- **THEN** the configured endpoint receives the request with query parameters or body as supplied

### Requirement: ADM-CORE-SVC-API-002 — Preserve API responses and errors
The API service SHALL return typed successful responses and preserve failed HTTP results for interceptors and callers.

#### Scenario: Service operation
- **WHEN** a request succeeds or fails
- **THEN** the caller receives the typed response or the unmodified observable error
