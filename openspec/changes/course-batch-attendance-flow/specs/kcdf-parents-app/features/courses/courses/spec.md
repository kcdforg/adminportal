## ADDED Requirements

### Requirement: MEM-PRG-004 Family-subscribed courses only
The Courses tab SHALL list only courses in which at least one family member is enrolled, one entry per student and batch, showing course, batch and student name. Courses with no family enrollment SHALL NOT be shown.

#### Scenario: Subscribed courses
- **WHEN** a parent opens the Courses tab
- **THEN** only entries for enrolled family members' batches are listed

#### Scenario: None subscribed
- **WHEN** no family member is enrolled
- **THEN** an empty state is shown
