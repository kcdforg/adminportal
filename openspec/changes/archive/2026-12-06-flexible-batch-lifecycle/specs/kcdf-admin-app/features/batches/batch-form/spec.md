## ADDED Requirements

### Requirement: ADM-BAT-008 Flexible batch creation
The batch creation screen SHALL provide a `schedule_type` selector defaulting to `flexible` (`Flexible` or `Fixed repeating`), SHALL require only `batch_name`, `program_id`, and `trainer_id`, SHALL treat `start_date`, `end_date`, `schedule_days`, `start_time`, and `end_time` as optional, SHALL allow `end_date` equal to or after `start_date`, and SHALL display field-level validation errors returned by the client or API.

#### Scenario: Create a flexible batch with no dates or times
- **WHEN** an elevated administrator fills in `batch_name`, `program_id`, and `trainer_id` with `schedule_type` set to `flexible` and leaves dates and times blank
- **THEN** submitting the form sends `POST /api/v1/batches` without date/time fields and succeeds

#### Scenario: Validation error surfaced to user
- **WHEN** the user enters an `end_date` before `start_date`, pairs only one of `start_time`/`end_time`, or receives `VALIDATION_FAILED` from the API
- **THEN** the form displays the specific field validation message(s) without losing the entered form values

#### Scenario: Non-elevated admin access denied
- **WHEN** a user without `super_admin` or `program_manager` role attempts to open `/batches/new`
- **THEN** access is blocked by `roleGuard`
