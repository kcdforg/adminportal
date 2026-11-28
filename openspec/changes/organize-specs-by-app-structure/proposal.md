## Why

The current flat `openspec/specs/` layout separates application concerns mostly by name, but it does not mirror the Angular or Ionic project structures. Contributors need a predictable place for screen behavior, reusable component contracts, and application/core contracts, while still keeping cross-application workflows in one place.

## What Changes

- Organize main specs by application: `api-backend-php/`, `kcdf-admin-app/`, `kcdf-parents-app/` and `common/`.
- For both front ends, split specs into:
  - `features/<feature>/<screen>/spec.md`: page/screen requirements, containing UI behavior and the functional behavior initiated from that screen.
  - `shared/components/<component>/spec.md`: reusable component contracts, including inputs, outputs, states, interaction, accessibility and visual behavior.
  - `shared/core/`: services, stores, guards, interceptors, pipes/directives, models, route/application bootstrap and other reusable application-wide logic.
  - `shared/layout/`: main shell, navigation and layouts where applicable.
- For the backend, organize specs by its existing domain structure and preserve the simple procedural architecture.
- Move cross-app business journeys to `common/workflows/<workflow>/spec.md`; move shared NFRs to `common/nfr/<category>/spec.md`.
- Preserve all existing requirement IDs and relationships. This is a location and ownership change only, not a behavior change.
- Use the same hierarchy inside a change's delta `specs/` directory for the applications/components/services actually affected by that change.

## Capabilities

No spec-level behavior is added or changed. This is an organization-only change, so specs are intentionally skipped for this proposal.

## Impact

- OpenSpec documentation and spec file locations.
- `openspec/config.yaml` and Copilot guidance must explain the new paths and the rule for placing screen, component, and core requirements.
- `requirements/workflows/` remains a legacy/readable workflow reference unless later moved into `openspec/specs/common/workflows/`.
- No application code, runtime behavior, APIs, or dependencies change.
