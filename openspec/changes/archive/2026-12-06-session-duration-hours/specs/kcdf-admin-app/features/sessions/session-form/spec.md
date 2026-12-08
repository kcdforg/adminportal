## ADDED Requirements

### Requirement: ADM-SES-004 Session start time and hours input
The session form SHALL require `start_time` (`HH:MM`), SHALL provide an optional `Duration (hours)` input (`duration_hours`, accepting positive decimal hours up to `24`) instead of a required `end_time` field, and SHALL display field-level validation errors without clearing entered form values.

#### Scenario: Create session with start time and hours
- **WHEN** an administrator enters `session_date`, `start_time` (`09:30`), and `duration_hours` (`1.5`) and saves
- **THEN** `POST /api/v1/batches/{id}/sessions` is sent with `start_time` and `duration_hours` (without requiring `end_time`) and the dialog closes on success

#### Scenario: Create session with start time and no hours
- **WHEN** an administrator enters `session_date` and `start_time` and leaves `duration_hours` blank
- **THEN** the form validates and creates the session with `duration_hours` omitted

#### Scenario: Invalid duration hours
- **WHEN** an administrator enters `0` or a negative number or more than `24` in `duration_hours`
- **THEN** an inline validation error is shown and the request is not sent
