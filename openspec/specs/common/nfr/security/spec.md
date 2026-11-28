# Security Specification

## Purpose
Define the behavior and observable acceptance scenarios for `common/nfr/security/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: NFR-SEC-001 Password storage
The system SHALL satisfy this requirement: Passwords shall be stored only as salted one-way hashes and checked with a constant-time verification function; plaintext passwords shall not be stored.

Rationale: Limits damage from database disclosure.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The `user_logins.password_hash` column holds hashes only; creating or changing a password through any endpoint stores a hash; login succeeds only when verification passes.
### Requirement: NFR-SEC-002 Token lifecycle
The system SHALL satisfy this requirement: Access tokens shall be short-lived signed JWTs; refresh tokens shall be stored server-side, be revocable, and be revoked on logout and when used for refresh. A missing or weak signing secret shall prevent the API from starting.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Access TTL and refresh TTL come from configuration (defaults 900 s and 2 592 000 s; the approved values are **TBD — requires approval**); a revoked or expired refresh token returns 401; `JWT_SECRET` shorter than 32 characters fails startup validation.
### Requirement: NFR-SEC-003 Server-side authorization
The system SHALL satisfy this requirement: Authorization shall be enforced by the API for every protected operation (roles `super_admin`, `program_manager`, `accounts`, `readonly`, group roles, and ownership/family scope); client route guards are a usability aid only.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** For each protected endpoint, a request from a user without the required role or scope is rejected, regardless of what the client UI shows. A role-by-operation matrix is **missing** (see NFR-SEC-011).
### Requirement: NFR-SEC-004 Input validation and injection protection
The system SHALL satisfy this requirement: Request input shall be validated before use; database access shall use parameterized queries; malformed JSON shall be rejected with a client error.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** PDO is configured with native prepared statements and exception mode; malformed JSON returns `MALFORMED_JSON` (400); validation failures return field-level errors.
### Requirement: NFR-SEC-005 Safe error handling and production configuration
The system SHALL satisfy this requirement: Unexpected failures shall return a generic error without internal details and shall be logged server-side; production start-up shall fail when database configuration is incomplete.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** A forced database error returns `INTERNAL_ERROR` (500) without SQL text; duplicate-key errors return `DUPLICATE_ENTRY` (409); `APP_ENV=production` with missing DB name/user throws at start-up.
### Requirement: NFR-SEC-006 Cross-origin access allow-list
The system SHALL satisfy this requirement: Browser cross-origin access shall be limited to origins configured in `CORS_ALLOWED_ORIGINS`.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** A request from a non-listed origin does not receive an `Access-Control-Allow-Origin` header for that origin.
