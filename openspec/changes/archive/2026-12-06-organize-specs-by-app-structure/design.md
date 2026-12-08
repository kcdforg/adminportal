## Context

OpenSpec already accepts nested capability paths. Current specs are flat and named by application/domain. The Angular admin project uses `features/`, `shared/`, `layout/` and `core/`; the Ionic member project organizes pages as feature folders and has shared/core concerns under `core/`. The migration must not alter requirement text or IDs; screen UI and functional behavior should stay together.

## Goals / Non-Goals

**Goals:**
- Make each page/screen discoverable from a path matching its Angular/Ionic location.
- Keep a page's UI behavior and functional behavior in one spec.
- Give reusable components and Angular core constructs durable, independent specs.
- Reuse component specs from multiple screen specs by stable relative references/IDs.
- Make cross-app workflow specs the place where end-to-end behavior is composed.

**Non-Goals:**
- No application code, routes, CSS, component, service or API changes.
- No change to business behavior or acceptance criteria during this move.
- No capability taxonomy beside workflow, screen, component and core organization.

## Decisions

### Screen/page ownership

Use `<app>/features/<feature>/<screen>/spec.md` for every routed page or significant screen. This spec contains both the screen's UI requirements and the user actions/business behavior initiated there.

Example:

```
openspec/specs/kcdf-admin-app/features/payments/payment-list/spec.md
openspec/specs/kcdf-parents-app/features/groups/group-detail/spec.md
```

A dialog that is route-independent but owned only by one feature remains under that feature, e.g. `features/families/family-form-dialog/spec.md`. A component reused by multiple screens belongs in `shared/components/` instead.

Alternative rejected: separate `functional/` and `ui/` trees per app. That splits one screen's behavior and makes changes harder to review atomically.

### Reusable components

Use `<app>/shared/components/<component>/spec.md`. Each component spec defines its public contract:

- purpose and approved reuse contexts;
- inputs and supported values;
- outputs/events and side effects;
- loading, empty, error, disabled and unavailable states;
- keyboard, focus and accessibility requirements;
- responsive/visual behavior where relevant.

A screen spec references the component by spec path and only describes screen-specific use or overrides. Do not duplicate the shared component rules.

### Core and shared Angular logic

Use `<app>/shared/core/<kind>/<subject>/spec.md`, e.g.:

```
shared/core/services/auth-session/spec.md
shared/core/guards/member-auth/spec.md
shared/core/interceptors/token-auth/spec.md
shared/core/pipes/date-format/spec.md
shared/core/state/auth-store/spec.md
shared/core/models/member-profile/spec.md
shared/core/bootstrap/app-config/spec.md
shared/core/routing/app-routes/spec.md
```

`models` are specified only when they define externally relevant contracts or constraints; pure TypeScript structure without behavioral meaning does not need a separate spec. Application bootstrap, providers, environment selection, global error handling and app-level initialization live in `shared/core/bootstrap/` or `routing/`.

### Layout/navigation

Use `<app>/shared/layout/<layout>/spec.md` for shared shells, tab bars and sidebars. A reusable navigation widget is a layout spec rather than a page spec.

### Backend and cross-app concerns

Backend specs use `api-backend-php/<domain>/spec.md`, matching the domain-oriented endpoint structure. `common/workflows/<workflow>/spec.md` contains the end-to-end journey, participating requirement IDs and handoffs among apps. `common/nfr/<category>/spec.md` contains platform-wide non-functional requirements.

### Stable mapping and moves

IDs are the migration key. A migration script records `old path -> new path -> IDs` in a manifest. Files are moved, not semantically rewritten. Spec headings and requirement IDs remain intact, so validation and traceability remain possible after moving.

### Deltas

An OpenSpec change uses the same nested paths under `changes/<name>/specs/`. A screen change may update only the screen and a shared component. A workflow-changing request may update `common/workflows/...` plus whichever app page/core specs are affected. Unaffected applications do not receive empty specs.

## Risks / Trade-offs

- A current functional requirement may cover several screens → Review the workflow coverage tables and assign scenarios to the initiating screen; if shared behavior applies, move it to a component/core spec and reference it rather than copy it.
- A UI spec may describe a shared control plus page use → Split shared behavior into `shared/components/`, retain only page-specific scenarios in the screen spec.
- Existing spec names may be referenced externally → Generate an old-to-new path manifest and update links/config before deleting old paths.
- Too much fragmentation → Create only page folders present in the application, component folders with reuse or a stable contract, and core folders with externally meaningful behavior.

## Migration Plan

1. Freeze requirement wording and inventory all current specs and IDs.
2. Inventory Angular/Ionic routed pages, shared components, layouts, services, guards, interceptors, stores and pipes/directives.
3. Produce an old-to-new mapping, reviewed against the project folders and workflow coverage.
4. Move backend, NFR and workflow specs into the new application/common hierarchy.
5. Combine each Angular/Ionic screen's current functional and UI requirements into the screen spec; create references for shared components/core contracts.
6. Update `openspec/config.yaml`, `.github/copilot-instructions.md` and OpenSpec README.
7. Run duplicate-ID, broken-reference and `openspec validate --all` checks; compare the before/after ID inventory.

Rollback: retain the mapping manifest and perform the moves in one commit; before commit, the old paths can be restored from the manifest/git without rewriting requirement content.

## Open Questions

- Whether old `admin-*` / `member-*` spec paths should be retained temporarily as redirect README files for tool compatibility. This does not affect the target structure or behavior.
