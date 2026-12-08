## 1. Database
- [x] 1.1 Verify schema supports needed batch fields; add migration only if a gap exists

## 2. API
- [x] 2.1 Add `GET /me/courses` and route
- [x] 2.2 Add `GET /me/batches/{id}/sessions` with family authorization and route
- [x] 2.3 Ensure `/batches` filters by `program_id` and returns enrolled counts
- [x] 2.4 Update swagger and API tests

## 3. Admin portal
- [x] 3.1 Change menu label from "Programs" to "Courses" in navigation and program-list heading
- [x] 3.2 Program list rows link to new `programs/:id` course detail route
- [x] 3.3 Create course detail page: display course info, batch list, and Create batch action (pre-selected course)
- [x] 3.4 Extend batch detail with three tabs: Students, Classes, Attendance Matrix
  - [x] 3.4.1 Students tab: list enrolled students; click student to show detailed attendance history (class name, date, status)
  - [x] 3.4.2 Classes tab: list sessions with date, time, status, attendance summary; click class date to list all enrolled students with status
  - [x] 3.4.3 Attendance matrix tab: non-editable table (students in rows, classes in columns, attendance status in cells)
  - [x] 3.4.4 Mark attendance via class view link to the session attendance page (hidden when locked); matrix and student views are read-only
- [ ] 3.5 Build and lint admin portal (not run; user waived checks)

## 4. Member app
- [x] 4.1 Courses tab: family-subscribed entries per student and batch
- [x] 4.2 Course detail: classes with attended/absent/excused/not marked
- [ ] 4.3 Build, lint and tests (not run; user waived checks)
