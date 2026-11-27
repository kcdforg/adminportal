# api-authentication Specification

## Purpose
This document describes the current backend authentication requirements in plain language. It covers member sign-in, admin sign-in, session protection, token refresh, logout, and the person currently signed in. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: API-AUTH-003 JWT access token verification
The system SHALL satisfy this requirement: Protected operations shall validate a bearer access token before allowing the request. Token identity, expiry, account type and portal claims must be valid.

Actor: Authenticated API users.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-004 Refresh access credentials
The system SHALL satisfy this requirement: A signed-in client submits an eligible refresh token to obtain replacement credentials. Expired, revoked and mismatched tokens are rejected.

Actor: Signed-in admin and member users.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-005 Logout and refresh-token revocation
The system SHALL satisfy this requirement: A client can end its session by submitting the matching refresh token. The system revokes that token so it cannot be used to renew access.

Actor: Signed-in admin and member users.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-006 Current authenticated account
The system SHALL satisfy this requirement: The current-account operation shall return the authenticated login and related profile context.

Actor: Signed-in users.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-007 Require username for member login
The system SHALL satisfy this requirement: The member login operation rejects a missing or blank username.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-008 Require password for member login
The system SHALL satisfy this requirement: The member login operation rejects a missing password.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-009 Restrict member login to member portal
The system SHALL satisfy this requirement: The member login operation calls portal authentication with the member portal type.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-010 Restrict admin login to admin portal
The system SHALL satisfy this requirement: The admin login operation calls portal authentication with the admin portal type.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-011 Require refresh token for credential renewal
The system SHALL satisfy this requirement: The refresh operation rejects a missing or blank refresh_token.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-012 Reject revoked refresh tokens
The system SHALL satisfy this requirement: The refresh operation rejects refresh tokens without a matching unrevoked, unexpired stored token.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-013 Rotate refresh token on renewal
The system SHALL satisfy this requirement: The refresh operation revokes the matched stored token and issues replacement credentials within a transaction.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-014 Check account activity on refresh
The system SHALL satisfy this requirement: The refresh operation rejects a login that is no longer active.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-015 Require matching login on logout
The system SHALL satisfy this requirement: The logout operation rejects a refresh token whose login or portal does not match the current access token.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.

### Requirement: API-AUTH-016 Return authenticated login profile
The system SHALL satisfy this requirement: The current-user operation returns login identity and portal information for a valid active login.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Acceptance criteria are not yet defined for this requirement.
