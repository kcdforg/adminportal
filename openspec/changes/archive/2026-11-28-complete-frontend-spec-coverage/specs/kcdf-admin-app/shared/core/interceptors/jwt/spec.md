# Spec Delta

## Purpose

Defines how the admin portal authorizes requests made while a session exists.

## ADDED Requirements

### Requirement: ADM-CORE-INT-JWT-001 — Attach access credentials
The JWT interceptor SHALL attach the current bearer token to outgoing requests when an access token exists.

#### Scenario: Observable contract
- **WHEN** an HTTP request starts with an available admin access token
- **THEN** the outgoing request includes bearer authorization; requests without a token remain unchanged
