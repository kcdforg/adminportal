# OpenSpec in KCDF Parents

- `specs/` — current requirements (source of truth), organized to mirror the applications.
  - `api-backend-php/<domain>/`
  - `kcdf-admin-app/features/<feature>/<screen>/` and `kcdf-admin-app/shared/{components,layout,core}/`
  - `kcdf-parents-app/features/<feature>/<screen>/` and `kcdf-parents-app/shared/{components,layout,core}/`
  - `common/workflows/` and `common/nfr/`

Screen specs combine UI and functional behavior. Screens reference reusable component specs instead of copying them. Core specs cover independently testable services, guards, interceptors, state, pipes/directives, routing and bootstrap behavior. Pure implementation-only models do not need specs.
- `changes/` — proposed work, one folder per change (proposal, delta specs, design, tasks). `nfr-hardening` is on hold.
- `changes/archive/` — completed changes (created by archiving).

## Incremental development loop

1. `/openspec-propose "<idea>"` — creates a change with proposal, delta specs, design and tasks.
2. Review and approve (or refine); `openspec validate <change>`.
3. `/openspec-apply-change <change>` — implement tasks in small steps (migration, API, admin, member).
4. `/openspec-archive-change <change>` — merge deltas into `specs/`.
Useful: `openspec list`, `openspec show <change>`, `openspec validate --all`.

Migrated specs have draft status; many acceptance criteria are still the original prose, and some requirements have none yet — improve them (real WHEN/THEN, split bundled requirements) as each area is next changed.
