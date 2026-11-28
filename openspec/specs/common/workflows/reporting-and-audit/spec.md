# Reporting And Audit Specification

# Reporting, Dashboard and Audit — Cross-application workflow

**Workflow ID:** `WF-REPORTING-AND-AUDIT`
**Status:** Draft; this area had no workflow before. Confirm the journeys with the product owner.

## Purpose
Define the behavior and observable acceptance scenarios for `common/workflows/reporting-and-audit/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: WF-REPORTING-AND-AUDIT Reporting And Audit Specification
The participating applications SHALL complete this cross-application workflow according to the journey and linked requirements below.

#### Scenario: Workflow completion
- **WHEN** an authorized actor follows the documented user journey
- **THEN** all participating applications complete their linked responsibilities
# Reporting And Audit Specification

# Reporting, Dashboard and Audit — Cross-application workflow

**Workflow ID:** `WF-REPORTING-AND-AUDIT`
**Status:** Draft; this area had no workflow before. Confirm the journeys with the product owner.

## Purpose

Describe how administrators review operational summaries, run reports, and inspect the audit trail of changes.

## User journey

1. An administrator opens the dashboard to see current operational totals.
2. The administrator runs an enrollment, attendance or payment report with the available filters.
3. The administrator opens the audit log, filters entries, and inspects what changed.

## Requirement coverage

All requirements that belong to this workflow. This list is the traceability source for the workflow; application documents remain authoritative for requirement text.

| Requirement | Title | Source |
|---|---|---|
| `API-LOG-003` | Inspect activity change | [activity-logs.md](../../../../../requirements/applications/api-backend/functional/activity-logs.md) |
| `API-LOG-004` | Reject unauthorized access | [activity-logs.md](../../../../../requirements/applications/api-backend/functional/activity-logs.md) |
| `API-ATT-010` | Record attendance update actor | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `ADM-LOG-001` | Browse activity records | [audit-logs.md](../../../../../requirements/applications/admin-portal/functional/audit-logs.md) |
| `ADM-LOG-002` | Inspect activity details | [audit-logs.md](../../../../../requirements/applications/admin-portal/functional/audit-logs.md) |
| `ADM-DSH-001` | View administration dashboard | [dashboard.md](../../../../../requirements/applications/admin-portal/functional/dashboard.md) |
| `ADM-RPT-004` | Handle report errors gracefully | [reports.md](../../../../../requirements/applications/admin-portal/functional/reports.md) |
| `ADM-RPT-001` | View attendance report | [reports.md](../../../../../requirements/applications/admin-portal/functional/reports.md) |
| `ADM-RPT-003` | View enrollment report | [reports.md](../../../../../requirements/applications/admin-portal/functional/reports.md) |
| `ADM-RPT-002` | View payment report | [reports.md](../../../../../requirements/applications/admin-portal/functional/reports.md) |
| `API-LOG-001` | View activity log | [activity-logs.md](../../../../../requirements/applications/api-backend/functional/activity-logs.md) |
| `API-LOG-002` | Filter activity log | [activity-logs.md](../../../../../requirements/applications/api-backend/functional/activity-logs.md) |
