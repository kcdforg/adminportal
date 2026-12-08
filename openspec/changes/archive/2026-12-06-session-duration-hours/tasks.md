## 1. Database
- [x] 1.1 Add migration `api-backend-php/database/migrations/20261206_add_session_duration_hours.sql` adding `duration_hours DECIMAL(4,2) NULL` after `end_time` on `batch_sessions`
- [x] 1.2 Update `api-backend-php/database/schema.sql` to include `duration_hours` on `batch_sessions`
- [x] 1.3 Apply `20261206_add_session_duration_hours.sql` to the local `parents_new` database

## 2. API (`api-backend-php`)
- [x] 2.1 Update `validateSession()` and add `computeSessionEndTime()` in `services/academics.php` (`duration_hours > 0 && <= 24`, up to 2 decimal places; normalize `duration_hours` in `getSession()`)
- [x] 2.2 Update `api/batches/session-store.php` and `api/sessions/update.php` to store `duration_hours`, auto-compute `end_time` when `start_time` and `duration_hours` are provided without `end_time`, and validate effective time ordering
- [x] 2.3 Update `swagger/openapi.json` for `/batches/{id}/sessions` and `/sessions/{id}`
- [x] 2.4 Add PHP tests covering `duration_hours` validation, `end_time` computation, `start_time`-only creation, and `update.php` recomputation; run `php -l` and PHP test suite

## 3. Admin Portal (`kcdf-admin-app`)
- [x] 3.1 Update `Session` and `CreateSessionRequest` in `src/app/core/models/index.ts` for optional `end_time` and `duration_hours`
- [x] 3.2 Update `SessionFormComponent` (`session-form.component.ts/.html`) to require `start_time` and offer optional `duration_hours` instead of `end_time` (with inline validation and API error display)
- [x] 3.3 Update `BatchDetailComponent` (`batch-detail.component.html`) Classes table Time column to format `start_time`, `end_time`, and `duration_hours` cleanly
- [x] 3.4 Run `npm run build` in `kcdf-admin-app`
