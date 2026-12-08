## Why
Creating a class session currently requires both `start_time` and `end_time` in the admin session form. Staff often know when a class starts and how many hours it lasts (e.g., `1`, `1.5`, `2`) without wanting to calculate or enter an explicit end time.

## What Changes
- **Database (`api-backend-php`):** Add `duration_hours DECIMAL(4,2) NULL` after `end_time` on `batch_sessions` via migration and update `schema.sql`.
- **API (`api-backend-php`):**
  - Update `validateSession()` to accept optional `duration_hours` (positive number `> 0` and `<= 24`, up to 2 decimal places) and optional `end_time`.
  - On `POST /api/v1/batches/{id}/sessions` and `PUT /api/v1/sessions/{id}`, store `duration_hours` (normalizing `''` to `null`) and automatically compute `end_time` from `start_time + duration_hours` when `start_time` and `duration_hours` are provided without an explicit `end_time` (provided the computed end time stays within the same day).
- **Admin Portal (`kcdf-admin-app`):**
  - Update `SessionFormComponent`: require `start_time`, replace the required `end_time` input with an optional `Duration (hours)` input (`duration_hours`, supporting decimals such as `0.5`, `1`, `1.5`, `2`), and surface field-level validation errors.
  - Update `BatchDetailComponent` Classes tab `Time` column to render `start_time` alongside `end_time` or `duration_hours` cleanly when `end_time` is null.

## Capabilities
### New Capabilities
- None.

### Modified Capabilities
- `api-backend-php/sessions`: Accept `duration_hours`, make `end_time` optional, and auto-compute `end_time` from `start_time` + `duration_hours`.
- `kcdf-admin-app/features/sessions/session-form`: Require `start_time` with optional `duration_hours` instead of `end_time`.
- `kcdf-admin-app/features/batches/batch-detail`: Display session `start_time` with `end_time` or `duration_hours` in the Classes list.

## Impact
- **Workflow:** `WF-SESSION-ATTENDANCE` (`openspec/specs/common/workflows/session-attendance/spec.md`)
- **Apps affected:** `api-backend-php` (migration, `schema.sql`, `services/academics.php`, `api/batches/session-store.php`, `api/sessions/update.php`, `swagger/openapi.json`, tests), `kcdf-admin-app` (`core/models`, `features/sessions/session-form`, `features/batches/batch-detail`). `kcdf-parents-app` is unaffected.
