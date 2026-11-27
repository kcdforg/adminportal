## Why

The 2026-11-09 NFR review found gaps: no login abuse protection, inconsistent password policy, no security-event logging, no health check, and several undefined targets. Sixteen shared NFRs were proposed; implementation was started on 2026-11-21 and then put on hold.

## What Changes

- ADDED 16 proposed NFRs across security, privacy, performance, reliability, availability, compatibility, accessibility, observability and maintainability (see `specs/`).
- Defaults chosen for open decisions (use sensible defaults): 5 failed logins per username in 15 minutes, 12-character minimum password for every account type, `APP_DEBUG=false` in production.
- Keep the backend procedural and simple (no Composer, no classes).

## Impact

- Backend: `services/identity.php`, auth endpoints, admin/member/invitation password validation, `api/health/`, a `login_attempts` migration, `.env` template.
- Admin and member apps: token storage decision only (NFR-SEC-009); no code change unless the decision changes.
- Status: **ON HOLD** — requirement text still has "TBD — requires approval" targets; resume with `/openspec-apply-change nfr-hardening` once approved. Previous record: `requirements/tracking/on-hold/changes.md`.
