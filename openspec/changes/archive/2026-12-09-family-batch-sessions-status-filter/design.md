## Context
- `api/me/batch-sessions.php` delegates to `canViewFamilyCourse()` and `getFamilyCourseSessions()` in `services/family-courses.php`.
- `getFamilyCourseSessions()` previously filtered `WHERE s.batch_id = :batch_id AND s.status = 'completed'`, hiding `scheduled` sessions even when attendance was marked.
- `kcdf-parents-app` (`CourseDetailPage`) renders whatever session rows the API returns (`c.session_date`, `c.status`, and student `attendance_status`).

## Decisions
1. **Status parsing helper (`services/family-courses.php`):**
   - Add `parseFamilyCourseSessionStatuses(?string $rawStatus): array` accepting `null`/empty/`all` (returns `[]` = no filter) or comma-separated values from `['scheduled', 'completed', 'cancelled', 'postponed']`.
   - Reject any unknown value with `InvalidArgumentException`, mapped by `api/me/batch-sessions.php` to `422` (`VALIDATION_FAILED`) with `details.status`.
2. **Parameterized query & default (`getFamilyCourseSessions`):**
   - Default to `[]` (all statuses) when `status` is omitted or `all` so parents immediately see both `scheduled` and `completed` classes without client-side logic.
   - When specific statuses are requested, bind each value as a prepared-statement placeholder (`:status_0`, `:status_1`, ...).
3. **Minimalist client update (`kcdf-parents-app`):**
   - Keep `CourseDetailPage` calling `getBatchClasses(batchId, studentId)` without extra filtering logic, while adding an optional `status?: string` argument on `MemberApiService.getBatchClasses()`.
