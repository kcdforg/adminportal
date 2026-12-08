## ADDED Requirements

### Requirement: MEM-PRG-007 Course detail batch status and schedule summary
The Course Detail summary SHALL display the batch's lifecycle status (`Upcoming`, `Active`, `Completed`) and schedule summary (`"Flexible schedule"` when flexible/unscheduled, or the configured days/time when fixed), and SHALL clearly show when an `upcoming` batch has no conducted classes yet.

#### Scenario: Open upcoming flexible batch
- **WHEN** a parent opens an enrolled `upcoming` flexible batch that has no completed classes yet
- **THEN** the summary shows the `Upcoming` status and `Flexible schedule`, and the classes section displays the empty state

#### Scenario: Batch not enrolled for family
- **WHEN** a parent requests a batch in which no active family member is enrolled
- **THEN** access is denied and an error state is displayed
