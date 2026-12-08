## Why
Admins need a drill-down flow Course -> Batches -> Batch (students, classes, attendance). Parents need to see only courses their family members are enrolled in, per batch, with class-by-class attendance. Much of the data and API already exists (programs, batches, sessions, attendance, enrollments); the UI flow and member-scoped read APIs are missing.

## What Changes
- Admin portal: course list opens a new course detail page that lists the course's batches and offers "Create batch" (course pre-selected). Batch rows open the batch detail page.
- Admin batch detail shows enrolled students, classes (sessions) conducted, and per-student attendance per class; admins can mark/edit attendance (existing session attendance endpoints).
- Parents app: Courses tab lists one entry per (student, batch) enrolled across all family members, showing course, batch and student. Opening an entry shows classes conducted for that batch with Present/Absent/Not marked for that student.
- API: two new read-only member-scoped endpoints; batch create accepts a pre-selected program. Existing admin endpoints reused.
- No DB migration expected; batch fields reuse the existing schema (name, program, start/end date, schedule, capacity, trainer, status). Any gap found during apply is added as a migration.

## Capabilities
### New Capabilities
- `kcdf-admin-app/features/programs/program-detail`: course detail with batch list and create-batch action.
### Modified Capabilities
- `kcdf-admin-app/features/batches/batch-detail`: students, classes, attendance.
- `kcdf-parents-app/features/courses/courses`, `.../course-detail`: family-scoped batch list, class attendance.
- `api-backend-php/batches`: member-scoped course and class-attendance reads.

## Impact
api-backend-php (new `api/me/*` endpoints, routes), kcdf-admin-app (programs, batches routes/components), kcdf-parents-app (courses pages, member-api.service). Late is displayed as attended; excused is displayed separately. Both count toward the admin attendance total, as confirmed by the user.
