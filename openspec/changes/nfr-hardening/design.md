## Context

Backend stays framework-free and procedural. Shared helpers live in `services/identity.php`; authorization uses the existing common functions.

## Decisions

- Login throttling uses a `login_attempts` table (username, ip, attempted_at); thresholds from `LOGIN_MAX_ATTEMPTS` and `LOGIN_LOCKOUT_MINUTES`.
- One `passwordPolicyErrors()` helper is used by admin creation, member login create/update and invitation acceptance.
- Security events (login success/failure/blocked) are written through the existing `logActivity` with entity type `auth`.
- Health check: `GET /api/v1/health` returns liveness plus a database ping.

## Open Questions

- Retention for security-event logs, performance targets, privacy/consent policy and supported browsers/devices remain business decisions.
