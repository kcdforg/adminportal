## Context
Existing: admin routes `programs`, `batches`, `batches/:id`, `batches/new`; API `batches/{id}/members`, `batches/{id}/sessions`, `sessions/{id}/attendance`; parents `courses`, `courses/:id`, currently fed by public `/batches`.

## Decisions
- Admin menu: change label from "Programs" to "Courses" in navigation and program list heading.
- Admin: add route `programs/:id` (course detail, batch list from `/batches?program_id=`); `batches/new?program_id=` pre-selects the course. Extend batch-detail with three tabs: students, classes, and attendance matrix using the existing endpoints.
  - Students tab: list enrolled students; clicking a student shows their detailed attendance history (class name, date, attendance status).
  - Classes tab: list sessions with date, time, status, and attendance summary; clicking a class shows students who attended that class.
  - Attendance matrix tab: non-editable table view with students in rows (first column) and classes in columns (first row), attendance status (Present/Late, Absent, Excused, Not marked) in each cell.
- Attendance marking: the matrix and student views are read-only; marking happens from the class view via a "Mark attendance" link to the existing `sessions/:id/attendance` page, hidden when the class is locked.
- Tab and column naming: Students, Classes, Attendance; the matrix lists classes oldest to newest. Admin `Session` has no class number, so classes are identified by title and date.
- Parents: new member-scoped endpoints `/me/courses` and `/me/batches/{id}/sessions` in procedural PHP, checking current active membership of both caller and student server-side (not client filtering). Unlike the existing enrollment detail endpoint, these endpoints allow every active family role to see the family's course and attendance information, per user approval.
- No migration; verify `batches` has the needed fields during apply.
- Attendance display: late is shown as attended; excused is shown as excused. Both count toward the admin attendance total.
