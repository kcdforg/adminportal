# Activity Log Specification

## Purpose
Defines the externally observable request and response contract of the admin `activity-log` service.

## Requirements

### Requirement: ADM-CORE-SVC-LOG-001 — List activity logs
The activity-log service SHALL retrieve audit records using the supplied list filters and pagination.

#### Scenario: Service operation
- **WHEN** an audit screen requests activity logs
- **THEN** the activity-log endpoint returns matching records and list metadata
