## 1. Database
- [x] 1.1 Verify schema supports needed batch fields; add migration only if a gap exists

## 2. API
- [ ] 2.1 Add `GET /me/courses` and route
- [ ] 2.2 Add `GET /me/batches/{id}/sessions` with family authorization and route
- [ ] 2.3 Ensure `/batches` filters by `program_id` and returns enrolled counts
- [ ] 2.4 Update swagger and API tests

## 3. Admin portal
- [ ] 3.1 Program list rows link to new `programs/:id` course detail
- [ ] 3.2 Course detail: batch list and Create batch (pre-selected course)
- [ ] 3.3 Batch detail: students, classes, attendance matrix and marking
- [ ] 3.4 Build and lint

## 4. Member app
- [ ] 4.1 Courses tab: family-subscribed entries per student and batch
- [ ] 4.2 Course detail: classes with attended/absent/excused/not marked
- [ ] 4.3 Build, lint and tests
