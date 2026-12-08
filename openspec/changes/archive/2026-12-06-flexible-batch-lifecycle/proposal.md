## Why
Course batches are created to enroll students, but currently `validateBatch()` requires `start_date` and rejects `end_date == start_date`, the batch form assumes a fixed schedule without showing field-level validation details, and the admin portal has no action to start an `upcoming` batch (`upcoming` -> `active`). Courses can have either a flexible (on-demand) class cadence or a fixed repeating cadence, with or without fixed start/end dates, and administrators need a clear way to start a batch when the course begins for those students.

## What Changes
- **Database (`api-backend-php`):** Add `schedule_type` (`ENUM('flexible', 'fixed') NOT NULL DEFAULT 'flexible'`) to `student_batches` via migration and update `schema.sql`.
- **API (`api-backend-php`):**
  - Update batch validation/creation/update so `program_id`, `batch_name`, and `trainer_id` are required while `start_date`, `end_date`, `schedule_days`, `start_time`, and `end_time` are optional; default `schedule_type` to `flexible`; allow same-day `end_date >= start_date`.
  - Add `POST /api/v1/batches/{id}/start` for elevated administrators to transition an `upcoming` batch to `active` (stamping `start_date` to today if blank).
  - Include `schedule_type`, `end_date`, `schedule_days`, `start_time`, and `end_time` in `GET /api/v1/me/courses` batch summaries while continuing to return `upcoming`, `active`, and `completed` enrollments.
- **Admin Portal (`kcdf-admin-app`):**
  - Update `batch-form` to default `schedule_type` to `flexible` (with option for `fixed`), require only course, batch name, and trainer, allow optional dates/times/schedule days, validate paired times and `end_date >= start_date`, and surface API field validation details.
  - Update `batch-detail` to display `schedule_type`, safely render missing dates, and add **Start Batch** (`upcoming` -> `active`) and **Complete Batch** (`active` -> `completed`) actions. Classes (`batch_sessions`) continue to be added manually whether the batch is `upcoming` or `active`.
  - Update `batch-list` to safely display optional `start_date` and show schedule type.
- **Member App (`kcdf-parents-app`):**
  - Update `courses` and `course-detail` to show `upcoming`, `active`, and `completed` batches with a clear batch status label and `"Flexible schedule"` when no fixed schedule is configured.

## Capabilities
### New Capabilities
- None (extends existing batch, admin batch UI, and member course capabilities).

### Modified Capabilities
- `api-backend-php/batches`: Flexible schedule fields/validation, `POST /api/v1/batches/{id}/start` lifecycle transition, and enriched `GET /api/v1/me/courses` batch metadata.
- `kcdf-admin-app/features/batches/batch-form`: Flexible vs fixed schedule selection, optional date/time fields, and field-level validation error display.
- `kcdf-admin-app/features/batches/batch-detail`: Start Batch / Complete Batch actions and flexible schedule display.
- `kcdf-admin-app/features/batches/batch-list`: Safe rendering of optional start date and schedule type.
- `kcdf-parents-app/features/courses/courses`: Display batch status (including `upcoming`) and flexible schedule indicator on family course cards.
- `kcdf-parents-app/features/courses/course-detail`: Display batch status and flexible schedule summary on course detail.

## Impact
- **Workflow:** `WF-PROGRAM-ENROLLMENT` (`openspec/specs/common/workflows/program-enrollment/spec.md`)
- **Apps affected:** `api-backend-php` (migration, `services/academics.php`, `services/family-courses.php`, `api/batches/store.php`, `api/batches/update.php`, `api/batches/start.php`, `api/routes.php`, `swagger/openapi.json`, tests), `kcdf-admin-app` (`core/models`, `core/services/batch.service.ts`, `features/batches/*`), `kcdf-parents-app` (`core/member-models.ts`, `features/courses/*`).
- **Deferred:** Automatic generation of repeating `batch_sessions` is intentionally excluded; classes continue to be added manually.
