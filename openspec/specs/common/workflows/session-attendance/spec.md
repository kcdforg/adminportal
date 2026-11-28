# Session Attendance Specification

# Session Attendance — Cross-application workflow

**Workflow ID:** `WF-SESSION-ATTENDANCE`
**Status:** Draft; confirm attendance correction and session-lock policies.

## Purpose
Define the behavior and observable acceptance scenarios for `common/workflows/session-attendance/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: WF-SESSION-ATTENDANCE Session Attendance Specification
The participating applications SHALL complete this cross-application workflow according to the journey and linked requirements below.

#### Scenario: Workflow completion
- **WHEN** an authorized actor follows the documented user journey
- **THEN** all participating applications complete their linked responsibilities
# Session Attendance Specification

# Session Attendance — Cross-application workflow

**Workflow ID:** `WF-SESSION-ATTENDANCE`
**Status:** Draft; confirm attendance correction and session-lock policies.

## Purpose

Describe how staff schedule a batch session, record attendance, and review or correct attendance records.

## Participating requirements

- `API-BAT-001` through `API-BAT-005` — Browse and manage batches and batch membership
- `API-SES-001` through `API-SES-005` — Browse, schedule, update, and lock sessions
- `API-ATT-001` through `API-ATT-003` — Read, record, and update attendance
- Admin portal session and attendance screens

## User journey

1. An authorized staff member opens a batch and schedules or selects a session.
2. The staff member reviews the members eligible for attendance.
3. The staff member records each member’s attendance and saves the session record.
4. The staff member reviews the saved attendance and corrects errors when permitted.
5. The staff member locks the attendance record when it is complete, if locking is part of the approved process.

## Acceptance criteria

- Attendance is associated with the correct batch, session, and eligible members.
- The user can distinguish unrecorded attendance from recorded attendance.
- Saved changes are clearly confirmed and remain visible when the session is reopened.
- Corrections are restricted according to the agreed role and lock policy.
- Invalid or incomplete attendance submissions are reported without losing entered information.

## Open questions

- Define attendance statuses and whether partial attendance is supported.
- Define who may edit attendance and whether locked records can be reopened.
- Confirm whether members can view their attendance and whether any notifications are required.

## Requirement coverage

All requirements that belong to this workflow. This list is the traceability source for the workflow; application documents remain authoritative for requirement text.

| Requirement | Title | Source |
|---|---|---|
| `API-ATT-001` | Read session attendance | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `API-ATT-002` | Record session attendance | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `API-ATT-003` | Update an attendance record | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `API-ATT-004` | Require attendance record for update | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `API-ATT-005` | Authorize attendance updates | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `API-ATT-007` | Require attendance status on update | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `API-ATT-008` | Restrict attendance status values | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `API-ATT-009` | Restrict updated attendance fields | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `API-SES-001` | Browse batch sessions | [sessions.md](../../../../../requirements/applications/api-backend/functional/sessions.md) |
| `API-SES-002` | View session details | [sessions.md](../../../../../requirements/applications/api-backend/functional/sessions.md) |
| `API-SES-003` | Schedule batch session | [sessions.md](../../../../../requirements/applications/api-backend/functional/sessions.md) |
| `API-SES-004` | Update batch session | [sessions.md](../../../../../requirements/applications/api-backend/functional/sessions.md) |
| `ADM-SES-001` | Schedule and update a session | [sessions.md](../../../../../requirements/applications/admin-portal/functional/sessions.md) |
| `API-ATT-010` | Record attendance update actor | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `ADM-RPT-001` | View attendance report | [reports.md](../../../../../requirements/applications/admin-portal/functional/reports.md) |
| `ADM-SES-002` | Record attendance | [sessions.md](../../../../../requirements/applications/admin-portal/functional/sessions.md) |
| `API-ATT-006` | Reject updates to locked attendance | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `API-ATT-011` | Recheck lock inside attendance transaction | [attendance.md](../../../../../requirements/applications/api-backend/functional/attendance.md) |
| `API-SES-005` | Lock session attendance | [sessions.md](../../../../../requirements/applications/api-backend/functional/sessions.md) |
| `ADM-SES-003` | Review, correct, and lock attendance | [sessions.md](../../../../../requirements/applications/admin-portal/functional/sessions.md) |
