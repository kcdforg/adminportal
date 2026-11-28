# Tasks

## 1. Verify the source/spec inventory

- [x] 1.1 Reconcile every Angular admin route and feature-owned dialog/component against screen specs; verify the inventory report identifies only intentionally shared layouts/components as non-screen entries.
- [x] 1.2 Reconcile every Ionic routed page, including nested `me` and public invitation routes, against page specs; verify no routed page lacks a spec.
- [x] 1.3 Reconcile admin guards, interceptors, services, store, pipe, directive, dialog/toast services and bootstrap/routing; verify every behavior-bearing unit maps to a core/component spec.
- [x] 1.4 Reconcile Ionic auth/API/session, guard, interceptor, tabs and bootstrap/routing; verify unused `sample-content.ts` and implementation-only models are explicitly classified as out of scope.

## 2. Add missing screen contracts

- [x] 2.1 Add the trainer create/edit dialog spec and verify its create, update, validation and error scenarios match the source and existing trainer workflow.
- [x] 2.2 Add invitation, notifications and nested `me` screen specs and verify UI actions, states and navigation are covered.
- [x] 2.3 Add screen dependency references for shared components/core where needed; verify no shared behavior is duplicated into a screen spec.

## 3. Add admin shared/core contracts

- [x] 3.1 Add bootstrap, route, auth/role guard, JWT/error interceptor and auth store/service specs; verify sign-in, refresh, authorization denial and expiry scenarios are represented.
- [x] 3.2 Add the common API service plus each domain service spec (activity log, attendance, batch, enrollment, family, group, member, notification, payment, program, session, trainer), currency pipe, tooltip directive, dialog and toast; verify there is one spec per behavior-bearing service file and that inputs/outputs/errors are testable without implementation details.

## 4. Add member shared/core contracts

- [x] 4.1 Add bootstrap, route, auth guard/interceptor, session store and auth service specs; verify public/protected routing and session-lifecycle scenarios are represented.
- [x] 4.2 Retain the member API and member authentication service specs; verify one spec maps to each of `member-api.service.ts` and `member-auth.service.ts`, including envelope/list handling, aggregation and session operations.

## 5. Validate and publish

- [x] 5.1 Run `openspec validate complete-frontend-spec-coverage --strict`; verify zero errors and zero warnings.
- [x] 5.2 Run a duplicate-ID and broken-reference check; verify all new IDs are unique and existing IDs remain unchanged.
- [x] 5.3 Re-run source/spec inventory comparison; verify all routed screens and behavior-bearing shared/core files are covered or explicitly excluded.
- [x] 5.4 Sync the approved deltas into the main specs, then verify `openspec validate --all --strict` passes.

## Workflow follow-up

- Review the observed-baseline requirements with the product owner; documentation does not approve behavior.
- Create separate OpenSpec changes for any desired security, UX or architecture corrections found during review.
- Archive this change after sync and validation.
