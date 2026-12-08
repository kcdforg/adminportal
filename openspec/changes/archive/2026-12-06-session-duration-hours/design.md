## Context
- `batch_sessions` currently has `start_time TIME NULL` and `end_time TIME NULL`.
- `validateSession()` in `api-backend-php/services/academics.php` already treats `start_time` and `end_time` as optional on the backend, validating `HH:MM` format and `end_time > start_time` when both are non-empty.
- `SessionFormComponent` (`kcdf-admin-app/src/app/features/sessions/session-form/session-form.component.ts/.html`) currently marks both `start_time` and `end_time` with `Validators.required`.
- `BatchDetailComponent` (`kcdf-admin-app/src/app/features/batches/batch-detail/batch-detail.component.html`) currently renders `{{ s.start_time || '—' }} – {{ s.end_time || '—' }}` in the Classes table.

## Decisions
1. **Database schema (`batch_sessions.duration_hours`):**
   - Add `duration_hours DECIMAL(4,2) NULL AFTER end_time` in `20261206_add_session_duration_hours.sql` and `database/schema.sql`.
2. **Backend validation & `end_time` computation:**
   - Validate `duration_hours` when non-empty: must be numeric, `> 0`, `<= 24`, and have at most 2 decimal places (`validateSession()`).
   - Add a small shared helper `computeSessionEndTime(string $startTime, float $hours): ?string` in `services/academics.php` (converting `HH:MM` + `round($hours * 60)` minutes; returning `HH:MM` if `< 1440` minutes so it stays on the same calendar date, or `null` if it crosses midnight).
   - In `api/batches/session-store.php`: normalize empty `start_time`/`end_time`/`duration_hours` to `null`; if `end_time` is not supplied and both `start_time` and `duration_hours` are provided, set `end_time = computeSessionEndTime($startTime, $durationHours)`.
   - In `api/sessions/update.php`: allow elevated admins to update `duration_hours` (and normalize empty strings to `null`). When `start_time` or `duration_hours` is updated without an explicit `end_time` in the update payload, recompute `end_time` from the effective `start_time` and `duration_hours` if both are present (or keep explicit `end_time` when supplied). Check effective `end_time > start_time` when both are non-empty.
   - Normalize `duration_hours` returned by `getSession()` as a float (or `null`) so JSON responses are typed cleanly.
3. **Admin Portal (`kcdf-admin-app`):**
   - `Session` and `CreateSessionRequest` (`core/models/index.ts`): make `start_time?: string | null`, `end_time?: string | null`, and add `duration_hours?: number | null`.
   - `SessionFormComponent`: keep `start_time` required; replace `end_time` control with `duration_hours` (`number | null`, optional, `min(0.25)` / `max(24)` or `> 0` & `<= 24`). When editing an existing session that has `duration_hours === null` and both `start_time` and `end_time`, pre-fill `duration_hours` from the difference in hours so editing works seamlessly.
   - `BatchDetailComponent`: format `Time` column cleanly: show `start_time` (trimmed to `HH:MM` if `HH:MM:SS`), plus `– end_time` if present, and/or `({{ s.duration_hours }}h)` if `duration_hours` is present.
