# admin-dashboard Specification

## Purpose
This document describes the administration dashboard as a starting point for routine work. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: ADM-DSH-001 View administration dashboard
The system SHALL satisfy this requirement: An administrator can open the dashboard to review key operational summaries, including family, active-batch, and pending-payment counts.

Actor: Signed-in administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Each displayed count is clearly labeled and represents the agreed definition of that measure.
- **THEN** A count respects the administrator’s access permissions.
- **THEN** The dashboard distinguishes unavailable data from a genuine zero count.
- **THEN** If one summary cannot be loaded, other available dashboard information remains usable.
- **THEN** Selecting a summary, when it is actionable, takes the user to the relevant area.
