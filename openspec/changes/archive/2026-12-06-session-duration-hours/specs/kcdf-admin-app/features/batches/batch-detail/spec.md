## ADDED Requirements

### Requirement: ADM-BAT-011 Display session time and hours in Classes list
The batch detail Classes tab SHALL display each session's `start_time` alongside its `end_time` or `duration_hours` when present, without rendering trailing placeholder dashes when `end_time` is null.

#### Scenario: Session with start time and hours
- **WHEN** a session has `start_time` and `duration_hours` (or `end_time`)
- **THEN** the Classes table Time column displays the start time and end time/hours cleanly

#### Scenario: Session with start time only
- **WHEN** a session has `start_time` and neither `end_time` nor `duration_hours`
- **THEN** only `start_time` is shown without `– —`
