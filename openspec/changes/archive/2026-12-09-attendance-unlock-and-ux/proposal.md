## Why
Three usability and operational gaps were observed in the admin portal attendance flow:
1. Once attendance is locked for a class session, there is no API endpoint or admin UI action to unlock it for corrections.
2. On the batch detail page, the Attendance tab renders plain text status labels without color coding, legend, or clear filtering for conducted classes.
3. Marking attendance on the session attendance page relies on per-row `<select>` dropdowns with no bulk actions, search, live counts, or visible remarks input.

## What Changes
- **API (`api-backend-php`):**
  - Extract a shared `setSessionAttendanceLock()` helper in `services/academics.php` used by both `api/sessions/lock.php` and a new `api/sessions/unlock.php` endpoint.
  - Register `POST /api/v1/sessions/{id}/unlock` in `api/routes.php` (restricted to elevated admins via `hasElevatedAccess($jwt)`), document it in `swagger/openapi.json`, and add unit/route coverage in `tests/session-lock.php`.
- **Admin Portal (`kcdf-admin-app`):**
  - Add `unlock(id)` to `SessionService`.
  - Update `BatchDetailComponent` to support locking/unlocking sessions from the Classes list and class detail view, and rework the Attendance tab into a 2D color-coded matrix (students × conducted class dates) with a color legend, Conducted/All Classes toggle, hover tooltips, and per-student / per-class summary totals.
  - Rework `SessionAttendanceComponent` to replace `<select>` controls with one-click color-coded status buttons (`Present`, `Late`, `Absent`, `Excused`), optional per-student remarks input, student search filter, bulk actions (`Mark All Present`, `Mark Unmarked Present`, `Mark All Absent`), live status counts, unsaved-change tracking, `Save & Lock`, and `Unlock Attendance` with confirmation.

## Capabilities
### New Capabilities
- None.

### Modified Capabilities
- `api-backend-php/sessions`: Add `POST /api/v1/sessions/{id}/unlock` for elevated admins to unlock locked session attendance.
- `kcdf-admin-app/features/batches/batch-detail`: Add Lock/Unlock attendance actions and rework the Attendance tab into a color-coded 2D matrix of students and conducted class dates.
- `kcdf-admin-app/features/sessions/session-attendance`: Rework attendance marking with one-click status buttons, bulk actions, remarks input, search, live summary, Save & Lock, and Unlock Attendance.

## Impact
- **Workflow:** `WF-SESSION-ATTENDANCE` (`openspec/specs/common/workflows/session-attendance/spec.md`)
- **Apps affected:** `api-backend-php` (`services/academics.php`, `api/routes.php`, `api/sessions/lock.php`, `api/sessions/unlock.php`, `swagger/openapi.json`, `tests/session-lock.php`), `kcdf-admin-app` (`core/services/session.service.ts`, `features/batches/batch-detail`, `features/sessions/session-attendance`). `kcdf-parents-app` is unaffected.
