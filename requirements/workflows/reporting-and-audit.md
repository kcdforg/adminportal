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
| `API-LOG-003` | Inspect activity change | [activity-logs.md](../applications/api-backend/functional/activity-logs.md) |
| `API-LOG-004` | Reject unauthorized access | [activity-logs.md](../applications/api-backend/functional/activity-logs.md) |
| `API-ATT-010` | Record attendance update actor | [attendance.md](../applications/api-backend/functional/attendance.md) |
| `ADM-LOG-001` | Browse activity records | [audit-logs.md](../applications/admin-portal/functional/audit-logs.md) |
| `ADM-LOG-002` | Inspect activity details | [audit-logs.md](../applications/admin-portal/functional/audit-logs.md) |
| `ADM-DSH-001` | View administration dashboard | [dashboard.md](../applications/admin-portal/functional/dashboard.md) |
| `ADM-RPT-004` | Handle report errors gracefully | [reports.md](../applications/admin-portal/functional/reports.md) |
| `ADM-RPT-001` | View attendance report | [reports.md](../applications/admin-portal/functional/reports.md) |
| `ADM-RPT-003` | View enrollment report | [reports.md](../applications/admin-portal/functional/reports.md) |
| `ADM-RPT-002` | View payment report | [reports.md](../applications/admin-portal/functional/reports.md) |
| `API-LOG-001` | View activity log | [activity-logs.md](../applications/api-backend/functional/activity-logs.md) |
| `API-LOG-002` | Filter activity log | [activity-logs.md](../applications/api-backend/functional/activity-logs.md) |
