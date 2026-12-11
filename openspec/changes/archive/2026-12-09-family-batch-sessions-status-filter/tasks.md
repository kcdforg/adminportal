## 1. API (`api-backend-php`)
- [x] 1.1 Add `parseFamilyCourseSessionStatuses()` and optional `$statuses` filtering (defaulting to all statuses) in `api-backend-php/services/family-courses.php`
- [x] 1.2 Parse and validate `$_GET['status']` in `api-backend-php/api/me/batch-sessions.php` (returning `422` on invalid values)
- [x] 1.3 Update `/me/batches/{id}/sessions` in `api-backend-php/swagger/openapi.json`
- [x] 1.4 Update `api-backend-php/tests/family-courses.php` with status filter (`all`, `completed`, `scheduled`, invalid `422`) and spouse-access test cases
- [ ] 1.5 Run `php -l` and `php api-backend-php/tests/family-courses.php` in an environment with PHP installed

## 2. Parents App (`kcdf-parents-app`)
- [x] 2.1 Add optional `status?: string` parameter to `MemberApiService.getBatchClasses()` in `kcdf-parents-app/src/app/core/member-api.service.ts`
- [x] 2.2 Run `tsc -p tsconfig.app.json --noEmit` and `npm run build` in `kcdf-parents-app`
- [x] 2.3 Verify family batch sessions behavior on deployed server (user confirmed working)
