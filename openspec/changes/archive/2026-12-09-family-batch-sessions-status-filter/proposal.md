## Why
`GET /api/v1/me/batches/{id}/sessions?student_id=` previously hardcoded `s.status = 'completed'`. Because classes created in the admin portal default to `scheduled` and marking/locking attendance does not change session status to `completed`, parents opening a course saw no classes. The API also lacked query options to request `all`, `completed`, `scheduled`, `cancelled`, or `postponed` classes.

## What Changes
- **API (`api-backend-php`):**
  - Update `getFamilyCourseSessions()` and `api/me/batch-sessions.php` to accept an optional `status` query parameter (`all`, `scheduled`, `completed`, `cancelled`, `postponed`, or comma-separated statuses), defaulting to `all` when omitted, and returning `422` (`VALIDATION_FAILED`) for invalid values.
  - Update `swagger/openapi.json` and `tests/family-courses.php` (including a spouse-access test case in the same family).
- **Parents App (`kcdf-parents-app`):**
  - Extend `MemberApiService.getBatchClasses(batchId, studentId, status?)` with an optional `status` parameter while keeping existing callers unchanged.

## Capabilities
### New Capabilities
- None.

### Modified Capabilities
- `api-backend-php/batches`: Add `status` filter options (`all`, `scheduled`, `completed`, `cancelled`, `postponed`) to `GET /api/v1/me/batches/{id}/sessions` with `all` as the default.

## Impact
- **Workflow:** `WF-SESSION-ATTENDANCE` (`openspec/specs/common/workflows/session-attendance/spec.md`)
- **Apps affected:** `api-backend-php` (`services/family-courses.php`, `api/me/batch-sessions.php`, `swagger/openapi.json`, `tests/family-courses.php`), `kcdf-parents-app` (`core/member-api.service.ts`). `kcdf-admin-app` is unaffected.
