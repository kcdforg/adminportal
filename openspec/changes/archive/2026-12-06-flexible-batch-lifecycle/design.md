## Context
- `student_batches` already stores nullable `start_date`, `end_date`, `schedule_days`, `start_time`, `end_time`, and `status ENUM('upcoming', 'active', 'completed', 'cancelled') DEFAULT 'upcoming'`.
- Currently `validateBatch()` in `api-backend-php/services/academics.php` treats `start_date` as required, does not require `trainer_id` on create, and uses `$data['end_date'] <= $data['start_date']` (rejecting same-day batches). `store.php` passes `$body['start_date'] ?? null` directly, which writes `''` if an empty string is sent.
- `kcdf-admin-app` has no status-transition action on `batch-detail` to start a batch, and `batch-form` displays only the top-level `"Validation failed"` message from `error.message` without showing `error.details`.
- `kcdf-parents-app` already receives `upcoming`, `active`, and `completed` enrollments from `GET /api/v1/me/courses`, but `getFamilyCourseEnrollments()` omits `schedule_type`, `end_date`, `schedule_days`, `start_time`, and `end_time`, and the UI does not show batch status or flexible schedule labels.

## Decisions
1. **Batch schedule cadence (`schedule_type`):**
   - Add `schedule_type ENUM('flexible', 'fixed') NOT NULL DEFAULT 'flexible'` after `batch_name` on `student_batches`.
   - Keep `start_date`, `end_date`, `schedule_days`, `start_time`, and `end_time` nullable for both modes so fixed-schedule batches without a fixed end date (ongoing) and flexible batches without pre-set dates/times are both supported.
   - Do not auto-generate `batch_sessions`; admins continue adding classes manually in `batch-detail`.
2. **Backend validation (`validateBatch` & `store.php`/`update.php`):**
   - On `create`, require `program_id` (positive int), `batch_name` (non-empty text <= 255), and `trainer_id` (positive int).
   - `start_date` is optional; normalize `''` to `null` in `store.php` and `update.php`.
   - Validate `schedule_type` in `['flexible', 'fixed']` when present; default to `'flexible'` on create.
   - When both `start_date` and `end_date` are non-empty valid dates, allow same-day batches (`end_date >= start_date`) and reject only `$data['end_date'] < $data['start_date']`.
   - Keep paired time validation: if either `start_time` or `end_time` is non-empty, require both and enforce `$data['end_time'] > $data['start_time']`.
3. **Batch start lifecycle (`POST /api/v1/batches/{id}/start`):**
   - Follow the procedural endpoint flow (`checkAuth`, `requirePermission(hasElevatedAccess($jwt))`, `getBatch`, validate state, `update`, `getBatch`, `logActivity`, `successResponse`).
   - Only `upcoming` batches can be started; return `422 INVALID_STATUS_TRANSITION` otherwise.
   - Accept optional JSON body `{ "start_date": "YYYY-MM-DD" }`. If the batch has no `start_date` and none is supplied, set `start_date` to today's server date (`date('Y-m-d')`). Set `status = 'active'`.
   - Adding classes (`POST /api/v1/batches/{id}/sessions`) remains permitted for both `upcoming` and `active` batches.
4. **Admin Portal (`kcdf-admin-app`):**
   - `BatchFormComponent`: Add `schedule_type` control defaulting to `'flexible'`. Make `start_date` optional (`Validators.required` removed from `start_date`), keep `batch_name`, `program_id`, and `trainer_id` required. Add inline validation feedback for date/time ordering and parse `err?.error?.details` into field/summary error feedback on API `VALIDATION_FAILED`.
   - `BatchDetailComponent`: Show `Schedule Type` (`Flexible` / `Fixed`) and handle `null` `start_date`. Add **Start Batch** button when `batch.status === 'upcoming'` (calls `BatchService.start(id)`) and **Complete Batch** button when `batch.status === 'active'` (calls `BatchService.update(id, { status: 'completed' })`).
   - `BatchListComponent`: Guard `b.start_date` for `null` (`b.start_date ? (b.start_date | date:'dd MMM yyyy') : '—'`) and show `Flexible` / `Fixed` indicator.
5. **Member App (`kcdf-parents-app`):**
   - `getFamilyCourseEnrollments()` includes `b.schedule_type, b.end_date, b.schedule_days, b.start_time, b.end_time`.
   - `CoursesPage` and `CourseDetailPage` render a clean status label (`Upcoming`, `Active`, `Completed`, `Cancelled`) and display `"Flexible schedule"` when `schedule_type === 'flexible'` (or when no fixed schedule fields are set).
