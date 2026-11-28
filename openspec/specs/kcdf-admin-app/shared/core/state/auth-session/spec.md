# Auth Session Specification

## Purpose
Defines externally observable admin session state and role derivation.

## Requirements

### Requirement: ADM-CORE-STA-AUT-001 — Expose a valid session state
The auth store SHALL expose tokens, current user, authentication status and the normalized admin role while rejecting missing, malformed or expired access-token state.

#### Scenario: Observable contract
- **WHEN** stored session data is loaded or changed
- **THEN** the exposed authentication and role state reflects valid tokens and is cleared on logout or corruption
