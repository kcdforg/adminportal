## Why

The current OpenSpec layout has screen, workflow, shared-component and layout coverage, but the Angular admin and Ionic member applications contain additional implemented behavior that is not specified: feature dialogs/pages, application bootstrap/routing, authentication state, guards, interceptors, pipes, directives and API services. Without these contracts, code-to-spec reviews can miss substantial user-visible and integration behavior.

## What Changes

- Add missing admin screen requirements for the trainer create/edit dialog and any other discovered screen behavior not represented independently.
- Add missing Ionic screen requirements for invitation acceptance, notifications, the member `me` section shell, and other source-backed pages that lack their own spec.
- Add shared core specs for admin, with one spec per behavior-bearing service file:
  - application bootstrap and router configuration;
  - auth store, authentication service, auth guard and role guard;
  - JWT and error interceptors;
  - domain API services;
  - INR currency pipe, tooltip directive, toast service and dialog service.
- Add shared core specs for the Ionic member application:
  - application bootstrap and router strategy;
  - member authentication/session store, auth guard and auth interceptor;
  - member API service behavior and response unwrapping;
  - member tabs layout/session behavior already partly covered, with only missing logout/session relationships added.
- Add requirement references from screens to the reusable component/core specs they depend on; do not duplicate shared behavior.
- Preserve current observed behavior as draft requirements. No new product behavior is approved by this change.

## Capabilities

### New Capabilities
- `kcdf-admin-app/features/trainers/trainer-form`: trainer create/edit dialog behavior.
- `kcdf-admin-app/shared/core/bootstrap/app-config`: zoneless change detection, router and HTTP provider configuration.
- `kcdf-admin-app/shared/core/routing/app-routes`: lazy routes, role policies, redirects and protected navigation.
- `kcdf-admin-app/shared/core/guards/authentication`: authentication-only route protection.
- `kcdf-admin-app/shared/core/guards/role-access`: role-based route protection and denial feedback.
- `kcdf-admin-app/shared/core/interceptors/jwt`: bearer token attachment.
- `kcdf-admin-app/shared/core/interceptors/error-handling`: 401 refresh, session failure, 403/404/5xx feedback.
- `kcdf-admin-app/shared/core/state/auth-session`: token, user and role state contract.
- `kcdf-admin-app/shared/core/services/authentication`: admin login, logout, refresh and current-user operations.
- `kcdf-admin-app/shared/core/services/api`: common request/response contract.
- `kcdf-admin-app/shared/core/services/activity-log`, `attendance`, `batch`, `enrollment`, `family`, `group`, `member`, `notification`, `payment`, `program`, `session`, and `trainer`: one spec for each corresponding service file and its operations.
- `kcdf-admin-app/shared/core/pipes/currency-inr`: INR formatting and null display.
- `kcdf-admin-app/shared/core/directives/tooltip`: accessible tooltip behavior.
- `kcdf-admin-app/shared/core/services/dialog`: shared dialog open/close contract.
- `kcdf-admin-app/shared/core/services/toast`: shared result-message contract.
- `kcdf-parents-app/features/invitations/invitation`: invitation lookup, validation, acceptance and session creation.
- `kcdf-parents-app/features/notifications/notifications`: notification load, retry and mark-read behavior.
- `kcdf-parents-app/features/me/me-section`: nested member/profile section shell.
- `kcdf-parents-app/shared/core/bootstrap/app-config`: Ionic route strategy, providers, HTTP and lazy-route preloading.
- `kcdf-parents-app/shared/core/routing/app-routes`: public routes, protected tab routes, child navigation and fallbacks.
- `kcdf-parents-app/shared/core/services/authentication`: member login/logout behavior.
- `kcdf-parents-app/shared/core/services/member-api`: member domain API calls and response envelope/list unwrapping.
- `kcdf-parents-app/shared/core/state/member-session`: profile/token restoration, expiry validation and session clearing.
- `kcdf-parents-app/shared/core/guards/member-authentication`: protected member navigation and return URL behavior.
- `kcdf-parents-app/shared/core/interceptors/authentication`: bearer-token behavior limited to this API origin.

### Modified Capabilities
- None. This change adds missing contracts without changing existing requirement text.

## Impact

- Specs only: `openspec/specs/kcdf-admin-app/` and `openspec/specs/kcdf-parents-app/`.
- No application code, API, database, dependency or runtime behavior changes.
- Baseline requirements are documentation of observed source behavior and require product-owner review before being treated as approved policy.
