## Context
Existing: admin routes `programs`, `batches`, `batches/:id`, `batches/new`; API `batches/{id}/members`, `batches/{id}/sessions`, `sessions/{id}/attendance`; parents `courses`, `courses/:id`, currently fed by public `/batches`.

## Decisions
- Admin: add route `programs/:id` (course detail, batch list from `/batches?program_id=`); `batches/new?program_id=` pre-selects the course. Extend batch-detail with students, classes and an attendance matrix using the existing endpoints.
- Parents: new member-scoped endpoints `/me/courses` and `/me/batches/{id}/sessions` in procedural PHP, checking current active membership of both caller and student server-side (not client filtering). Unlike the existing enrollment detail endpoint, these endpoints allow every active family role to see the family's course and attendance information, per user approval.
- No migration; verify `batches` has the needed fields during apply.
- Attendance display: late is shown as attended; excused is shown as excused. Both count toward the admin attendance total.
