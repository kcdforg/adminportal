## 1. Security (backend)

- [ ] 1.1 Add `login_attempts` migration and throttling in `authenticatePortalLogin` (NFR-SEC-007)
- [ ] 1.2 Add shared `passwordPolicyErrors()` and use it in admin, member login and invitation endpoints (NFR-SEC-008)
- [ ] 1.3 Refuse `APP_DEBUG=true` when `APP_ENV=production`; add `.env.example` (NFR-SEC-012)
- [ ] 1.4 Send security headers from the front controller (NFR-SEC-010)

## 2. Observability

- [ ] 2.1 Log login success, failure, blocked, logout and refresh failure (NFR-OBS-001)
- [ ] 2.2 Implement `GET /api/v1/health` with database check and register the route (NFR-OBS-004)

## 3. Decisions and documentation

- [ ] 3.1 Record token-storage decision (NFR-SEC-009) and role/permission matrix (NFR-SEC-011)
- [ ] 3.2 Obtain approval for privacy, performance, availability, compatibility and accessibility targets
