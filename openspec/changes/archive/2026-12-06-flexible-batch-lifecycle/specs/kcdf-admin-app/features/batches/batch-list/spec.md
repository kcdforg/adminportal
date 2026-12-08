## ADDED Requirements

### Requirement: ADM-BAT-010 Flexible batch list display
The batch list screen SHALL display each batch's `schedule_type` (`Flexible` or `Fixed`) and SHALL render `—` when `start_date` is `null`.

#### Scenario: Flexible batch with no start date in list
- **WHEN** the batch list includes an `upcoming` flexible batch whose `start_date` is `null`
- **THEN** the Start Date column displays `—` and the schedule type is shown without formatting errors

#### Scenario: Non-elevated admin access denied
- **WHEN** a user without `super_admin` or `program_manager` role attempts to open `/batches`
- **THEN** access is blocked by `roleGuard`
