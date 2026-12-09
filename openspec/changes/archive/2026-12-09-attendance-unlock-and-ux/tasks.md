## 1. API (`api-backend-php`)
- [x] 1.1 Extract `setSessionAttendanceLock()` in `api-backend-php/services/academics.php` and refactor `api-backend-php/api/sessions/lock.php` to use it
- [x] 1.2 Add `api-backend-php/api/sessions/unlock.php` and register `POST /api/v1/sessions/{id}/unlock` in `api-backend-php/api/routes.php`
- [x] 1.3 Document `/sessions/{id}/unlock` in `api-backend-php/swagger/openapi.json`
- [x] 1.4 Add route and state-transition tests in `api-backend-php/tests/session-lock.php` (not executed locally because PHP is not installed in this environment)

## 2. Admin Portal (`kcdf-admin-app`)
- [x] 2.1 Add `unlock(id)` to `kcdf-admin-app/src/app/core/services/session.service.ts`
- [x] 2.2 Add lock/unlock actions (with unlock confirmation) and rework the Attendance tab into a 2D color-coded matrix in `BatchDetailComponent` (`batch-detail.component.ts/.html`)
- [x] 2.3 Rework `SessionAttendanceComponent` (`session-attendance.component.ts/.html`) with one-click status buttons, remarks input, student filter, bulk actions, live summary counts, `Save & Lock`, and `Unlock Attendance`
- [x] 2.4 Verify `tsc -p tsconfig.app.json --noEmit` and `npm run build` in `kcdf-admin-app` and manually verify functionality
