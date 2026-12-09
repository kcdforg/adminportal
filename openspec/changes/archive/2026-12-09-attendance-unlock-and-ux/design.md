## Context
- `api/sessions/lock.php` sets `batch_sessions.attendance_locked = 1` for elevated admins (`admin_super`, `admin_program_manager`), while no unlock endpoint existed.
- `BatchDetailComponent` rendered the Attendance tab as plain text cells without color fills, legend, or filtering of unconducted/cancelled classes, and hid the attendance link in `#classDetail` when locked.
- `SessionAttendanceComponent` used a `<select>` per student row, did not expose `notesCtrl` in the template, and lacked bulk marking, filtering, live counters, or unlock support.

## Decisions
1. **Shared lock/unlock helper (`api-backend-php`):**
   - Extract `setSessionAttendanceLock(Medoo\Medoo $database, array $jwt, int $id, bool $lock): array` in `services/academics.php` to avoid duplicating transaction, row-locking, error handling (`NOT_FOUND`, `ALREADY_LOCKED`, `NOT_LOCKED`), and activity logging (`lock` / `unlock`) between `api/sessions/lock.php` and `api/sessions/unlock.php`.
   - Restrict `POST /api/v1/sessions/{id}/unlock` with `requirePermission(hasElevatedAccess($jwt))` matching `lock.php`.
2. **Batch Detail 2D Matrix & Lock Controls (`kcdf-admin-app`):**
   - Keep the Attendance tab read-only (`ADM-BAT-006`) while color-coding each intersection cell and pill (`present` emerald, `late` amber, `absent` rose, `excused` purple, unmarked neutral gray) with a legend and remark-aware hover tooltips.
   - Default the matrix columns to conducted sessions (sessions with recorded attendance, `completed` status, or `scheduled` sessions on or before today; excluding `cancelled`/`postponed` without attendance) with a `Conducted` / `All Classes` toggle when non-conducted classes exist.
   - Add per-session lock/unlock buttons in the Classes table and class detail view, requiring confirmation via `ConfirmDialogComponent` before unlocking.
3. **Reworked Session Attendance Marking (`kcdf-admin-app`):**
   - Replace per-row `FormControl` `<select>` controls with reactive signal-backed rows (`status`, `notes`, `initialStatus`, `initialNotes`, `recorded`) so live summary counts and unsaved change counts update immediately.
   - Render four accessible color-coded toggle buttons (`Present`, `Late`, `Absent`, `Excused`) plus an optional remark input per student, a student search filter, bulk action buttons (`Mark All Present`, `Mark Unmarked Present`, `Mark All Absent`), `Save & Lock`, and `Unlock Attendance` (with confirmation dialog) in both the header and locked banner.
