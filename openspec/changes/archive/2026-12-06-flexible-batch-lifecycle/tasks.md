## 1. Database
- [x] 1.1 Add migration `api-backend-php/database/migrations/20261206_add_batch_schedule_type.sql` adding `schedule_type ENUM('flexible', 'fixed') NOT NULL DEFAULT 'flexible'` to `student_batches`
- [x] 1.2 Update `api-backend-php/database/schema.sql` to include `schedule_type` on `student_batches`
- [x] 1.3 Apply pending migrations (`20261108_add_batch_schedule_fields.sql` if missing, and `20261206_add_batch_schedule_type.sql`) to the local database

## 2. API (`api-backend-php`)
- [x] 2.1 Update `validateBatch()` in `services/academics.php` to require `trainer_id` on create, make `start_date` optional, validate `schedule_type` (`flexible` | `fixed`), and allow `end_date >= start_date`
- [x] 2.2 Update `api/batches/store.php` and `api/batches/update.php` to persist `schedule_type` (default `flexible`) and normalize empty `start_date`/`end_date`/`schedule_days`/`start_time`/`end_time` to `null`
- [x] 2.3 Add `POST /api/v1/batches/{id}/start` (`api/batches/start.php`) and register it in `api/routes.php` to transition `upcoming` -> `active`, stamp `start_date` if blank, and log activity
- [x] 2.4 Update `getFamilyCourseEnrollments()` in `services/family-courses.php` to return `schedule_type`, `end_date`, `schedule_days`, `start_time`, and `end_time` on each batch
- [x] 2.5 Update `swagger/openapi.json` and add/run PHP tests covering flexible batch create, same-day dates, validation failures, and `POST /api/v1/batches/{id}/start` (`php -l` on modified PHP files and `php api-backend-php/tests/...`)

## 3. Admin Portal (`kcdf-admin-app`)
- [x] 3.1 Update `Batch` and `CreateBatchRequest` in `src/app/core/models/index.ts` and add `start(id, startDate?)` to `src/app/core/services/batch.service.ts`
- [x] 3.2 Update `BatchFormComponent` (`batch-form.component.ts/.html`) with `schedule_type` (default `flexible`), optional `start_date`, inline date/time range validation (`end_date >= start_date`, paired times), and field-level API `error.details` display
- [x] 3.3 Update `BatchDetailComponent` (`batch-detail.component.ts/.html`) to display `schedule_type` and nullable `start_date`, and add **Start Batch** (`upcoming` -> `active`) and **Complete Batch** (`active` -> `completed`) actions
- [x] 3.4 Update `BatchListComponent` (`batch-list.component.html`) to safely render null `start_date` as `—` and display schedule type
- [x] 3.5 Run `npm run build` and `npm test` in `kcdf-admin-app` (`npm run build` passed; no `test` target or `*.spec.ts` configured in `angular.json`)

## 4. Member App (`kcdf-parents-app`)
- [x] 4.1 Update `FamilyEnrollment` / `CourseBatch` types in `src/app/core/member-models.ts` for `schedule_type`, `end_date`, `schedule_days`, `start_time`, `end_time`, and `status`
- [x] 4.2 Update `CoursesPage` (`courses.page.html`) and `CourseDetailPage` (`course-detail.page.html`) to show batch status (`Upcoming`, `Active`, `Completed`) and `"Flexible schedule"` when flexible/unscheduled
- [x] 4.3 Run `npm run build`, `npm run lint`, and `npm test` in `kcdf-parents-app`
