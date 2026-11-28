# Authentication Specification

# Authentication — Cross-application workflow

**Workflow ID:** `WF-AUTHENTICATION`
**Status:** Draft; confirm sign-in, session, and access policies with the product owner.

## Purpose
Define the behavior and observable acceptance scenarios for `common/workflows/authentication/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: WF-AUTHENTICATION Authentication Specification
The participating applications SHALL complete this cross-application workflow according to the journey and linked requirements below.

#### Scenario: Workflow completion
- **WHEN** an authorized actor follows the documented user journey
- **THEN** all participating applications complete their linked responsibilities
# Authentication Specification

# Authentication — Cross-application workflow

**Workflow ID:** `WF-AUTHENTICATION`
**Status:** Draft; confirm sign-in, session, and access policies with the product owner.

## Purpose

Describe how an administrator or member signs in, uses protected areas, and ends a session.

## Participating requirements

- `ADM-AUTH-001` — Admin portal sign-in
- `MEM-AUTH-002` — Member portal sign-in
- `API-AUTH-003` — JWT access token verification
- `API-AUTH-004` — Refresh access credentials
- `API-AUTH-005` — Logout and refresh-token revocation
- `API-AUTH-006` — Current authenticated account
- `ADM-AUTH-007` — Require admin sign-in for protected screens
- `ADM-AUTH-008` — Restrict administrator screens by role
- `MEM-AUTH-009` — Persist member session
- `MEM-AUTH-010` — Clear member session

## User journey

1. The user opens the appropriate portal and enters their credentials.
2. The portal submits the credentials and reports success or a useful sign-in error.
3. After successful sign-in, the user can access only the areas permitted for their account.
4. When a session needs renewal, the portal renews it without losing the user’s work where possible.
5. On sign-out, the portal clears the local session and the user can no longer access protected areas.

## Acceptance criteria

- Admin and member users follow the correct portal sign-in experience.
- Invalid credentials do not grant access and produce clear feedback.
- Protected areas require an active authenticated session.
- Users without the required role cannot access role-restricted areas.
- Session renewal and sign-out have consistent outcomes across both portals.

## Open questions

- Confirm session timeout expectations and whether users should be returned to their original destination after signing in.
- Confirm what user-facing message is appropriate when a session expires or cannot be renewed.

## Requirement coverage

All requirements that belong to this workflow. This list is the traceability source for the workflow; application documents remain authoritative for requirement text.

| Requirement | Title | Source |
|---|---|---|
| `API-AUTH-010` | Restrict admin login to admin portal | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-INV-005` | Accept invitation and register account | [invitations.md](../../../../../requirements/applications/api-backend/functional/invitations.md) |
| `ADM-AUTH-001` | Admin portal sign-in | [authentication.md](../../../../../requirements/applications/admin-portal/functional/authentication.md) |
| `API-AUTH-007` | Require username for member login | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-AUTH-008` | Require password for member login | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-AUTH-009` | Restrict member login to member portal | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `MEM-AUTH-002` | Member portal sign-in | [authentication.md](../../../../../requirements/applications/member-portal/functional/authentication.md) |
| `API-AUTH-003` | JWT access token verification | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-AUTH-004` | Refresh access credentials | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-AUTH-005` | Logout and refresh-token revocation | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-AUTH-006` | Current authenticated account | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-AUTH-011` | Require refresh token for credential renewal | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-AUTH-012` | Reject revoked refresh tokens | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-AUTH-013` | Rotate refresh token on renewal | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-AUTH-014` | Check account activity on refresh | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-AUTH-015` | Require matching login on logout | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `API-AUTH-016` | Return authenticated login profile | [authentication.md](../../../../../requirements/applications/api-backend/functional/authentication.md) |
| `MEM-AUTH-009` | Maintain member session | [authentication.md](../../../../../requirements/applications/member-portal/functional/authentication.md) |
| `MEM-AUTH-010` | Sign out | [authentication.md](../../../../../requirements/applications/member-portal/functional/authentication.md) |
| `ADM-AUTH-007` | Require sign-in for protected screens | [authentication.md](../../../../../requirements/applications/admin-portal/functional/authentication.md) |
| `ADM-AUTH-008` | Restrict screens by administrator role | [authentication.md](../../../../../requirements/applications/admin-portal/functional/authentication.md) |
| `API-ADM-001` | List administrator accounts | [administrators.md](../../../../../requirements/applications/api-backend/functional/administrators.md) |
| `API-ADM-002` | View administrator account | [administrators.md](../../../../../requirements/applications/api-backend/functional/administrators.md) |
| `API-ADM-003` | Create administrator account | [administrators.md](../../../../../requirements/applications/api-backend/functional/administrators.md) |
| `API-ADM-004` | Update administrator account | [administrators.md](../../../../../requirements/applications/api-backend/functional/administrators.md) |
| `API-MEM-005` | Create member login | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `API-MEM-006` | Maintain member login | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `ADM-FAM-009` | Manage member login access for family members | [families.md](../../../../../requirements/applications/admin-portal/functional/families.md) |
