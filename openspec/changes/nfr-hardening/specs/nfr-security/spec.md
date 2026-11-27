## ADDED Requirements

### Requirement: NFR-SEC-007 Login abuse protection
The system SHALL satisfy this requirement: The system shall limit repeated failed logins per account and/or source using a mechanism and thresholds to be approved.

Rationale: No rate limiting, lockout or attempt counter was found (`api-backend-php/api/auth/login.php`, `admin-login.php`, schema).

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** After the approved number of failures within the approved window, further attempts are rejected for the approved period. Thresholds: **TBD — requires approval**.

### Requirement: NFR-SEC-008 Consistent password policy
The system SHALL satisfy this requirement: One password policy shall apply to all account types.

Rationale: Administrator creation enforces a 12-character minimum (`api/admins/store.php:35`); an equivalent rule was not found for member logins or invitation acceptance.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Creating or changing a password for any account type below the approved minimum is rejected. Minimum and complexity: **TBD — requires approval**.

### Requirement: NFR-SEC-009 Client token storage
The system SHALL satisfy this requirement: The approved storage approach for access and refresh tokens in the browser/app shall be documented and reviewed.

Rationale: Both apps keep tokens in `localStorage` (`kcdf-admin-app/src/app/core/store/auth.store.ts:85`, `kcdf-parents-app/src/app/core/member-session.store.ts`). Whether this is acceptable for admin and member data is a risk decision, not a confirmed defect.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** A decision record exists; if changed, tokens are not readable by page script. **Requires business/security decision.**

### Requirement: NFR-SEC-010 HTTP security headers and transport
The system SHALL satisfy this requirement: The hosted API shall be served over HTTPS and send security headers approved by the project.

Rationale: No header configuration is in the repository; hosting configuration may exist outside it.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** A scan of the deployed environment shows the approved headers and HTTPS-only access. **Unknown** — needs deployment inspection.

### Requirement: NFR-SEC-011 Role and permission matrix
The system SHALL satisfy this requirement: A role × operation matrix shall be maintained and each protected API operation shall have an authorization test.

Rationale: Roles exist in code but no requirement lists them (supports NFR-SEC-003).

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Matrix reviewed by the product owner; each cell with "denied" has a passing negative test.

### Requirement: NFR-SEC-012 Debug off by default in production
The system SHALL satisfy this requirement: Debug/query logging shall be disabled when `APP_ENV=production`.

Rationale: `APP_DEBUG` defaults to `true` and enables Medoo logging (`config/config.php:38`, `config/init.php:52`). Whether production sets it to false is not visible in the repository.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The production configuration template sets `APP_DEBUG=false`, or startup refuses debug in production. **Unknown** for the live deployment.
