## ADDED Requirements

### Requirement: MEM-PRG-006 Course batch status and flexible schedule
Each enrolled batch entry on the Courses screen SHALL display the batch's lifecycle status (`Upcoming`, `Active`, `Completed`) including `upcoming` batches, and SHALL display `"Flexible schedule"` when `schedule_type` is `flexible` or no fixed schedule is set.

#### Scenario: Enrolled in upcoming flexible batch
- **WHEN** a parent views the Courses tab and a family member is enrolled in an `upcoming` flexible batch
- **THEN** the card displays the course, batch, student name, `Upcoming` status label, and `Flexible schedule`

#### Scenario: Unauthenticated member
- **WHEN** an unauthenticated user navigates to `/courses`
- **THEN** `memberAuthGuard` redirects to `/login`
