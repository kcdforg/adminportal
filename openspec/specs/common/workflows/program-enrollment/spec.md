# Program Enrollment Specification

# Program Enrollment — Cross-application workflow

**Workflow ID:** `WF-PROGRAM-ENROLLMENT`
**Status:** Draft; confirm the intended member self-service and administrator-assisted enrollment policies.

## Purpose
Define the behavior and observable acceptance scenarios for `common/workflows/program-enrollment/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: WF-PROGRAM-ENROLLMENT Program Enrollment Specification
The participating applications SHALL complete this cross-application workflow according to the journey and linked requirements below.

#### Scenario: Workflow completion
- **WHEN** an authorized actor follows the documented user journey
- **THEN** all participating applications complete their linked responsibilities
# Program Enrollment Specification

# Program Enrollment — Cross-application workflow

**Workflow ID:** `WF-PROGRAM-ENROLLMENT`
**Status:** Draft; confirm the intended member self-service and administrator-assisted enrollment policies.

## Purpose

Describe how program and batch information leads to a family member being enrolled in a batch.

## Participating requirements

- `API-PRG-001` — Browse programs through API
- `MEM-PRG-002` — Display courses in Ionic app
- `API-PRG-003` — Create program
- `API-PRG-004` — Update program
- `API-PRG-005` — Change program status
- `API-BAT-001` through `API-BAT-005` — Browse, view, manage, and review batch membership
- `API-ENR-001` through `API-ENR-003` — Browse, create, and cancel enrollments

## User journey

1. An administrator maintains programs and the batches offered under them.
2. An authorized user reviews the available program and batch information.
3. The user selects an eligible family member and a suitable batch.
4. The system validates eligibility and prevents invalid or duplicate enrollment.
5. The user receives confirmation and can review the resulting enrollment.
6. If cancellation is permitted, an authorized user cancels the enrollment and receives confirmation.

## Acceptance criteria

- Users see only program and batch options they are permitted to view.
- Enrollment requires a valid family member and an eligible batch.
- The system clearly reports successful enrollment and validation failures.
- Enrollment status is consistent wherever it is displayed.
- Cancellation follows the agreed policy and does not leave the user uncertain about the result.

## Open questions

- Confirm whether members can enroll themselves or whether enrollment is administrator-assisted only.
- Define eligibility, capacity, duplicate-enrollment, cancellation, and wait-list rules.
- Confirm whether any fees or payment checks are prerequisites to enrollment.
- Confirm the expected member-facing course/program experience; sample content is not a substitute for an approved enrollment journey.

## Requirement coverage

All requirements that belong to this workflow. This list is the traceability source for the workflow; application documents remain authoritative for requirement text.

| Requirement | Title | Source |
|---|---|---|
| `API-PRG-003` | Create program | [programs.md](../../../../../requirements/applications/api-backend/functional/programs.md) |
| `API-PRG-004` | Update program | [programs.md](../../../../../requirements/applications/api-backend/functional/programs.md) |
| `API-PRG-005` | Change program status | [programs.md](../../../../../requirements/applications/api-backend/functional/programs.md) |
| `ADM-DSH-001` | View administration dashboard | [dashboard.md](../../../../../requirements/applications/admin-portal/functional/dashboard.md) |
| `ADM-PRG-002` | Create and edit programs | [programs.md](../../../../../requirements/applications/admin-portal/functional/programs.md) |
| `ADM-PRG-003` | Manage program status | [programs.md](../../../../../requirements/applications/admin-portal/functional/programs.md) |
| `ADM-SES-001` | Schedule and update a session | [sessions.md](../../../../../requirements/applications/admin-portal/functional/sessions.md) |
| `MEM-PRG-003` | View program or course details | [programs.md](../../../../../requirements/applications/member-portal/functional/programs.md) |
| `API-BAT-001` | Browse batches | [batches.md](../../../../../requirements/applications/api-backend/functional/batches.md) |
| `API-BAT-002` | View batch details | [batches.md](../../../../../requirements/applications/api-backend/functional/batches.md) |
| `API-BAT-003` | Create batch | [batches.md](../../../../../requirements/applications/api-backend/functional/batches.md) |
| `API-BAT-004` | Update batch | [batches.md](../../../../../requirements/applications/api-backend/functional/batches.md) |
| `API-BAT-005` | View batch membership | [batches.md](../../../../../requirements/applications/api-backend/functional/batches.md) |
| `API-SES-001` | Browse batch sessions | [sessions.md](../../../../../requirements/applications/api-backend/functional/sessions.md) |
| `API-SES-003` | Schedule batch session | [sessions.md](../../../../../requirements/applications/api-backend/functional/sessions.md) |
| `ADM-BAT-001` | Browse and view batches | [batches.md](../../../../../requirements/applications/admin-portal/functional/batches.md) |
| `ADM-BAT-002` | Create and update batches | [batches.md](../../../../../requirements/applications/admin-portal/functional/batches.md) |
| `ADM-BAT-003` | Review batch membership | [batches.md](../../../../../requirements/applications/admin-portal/functional/batches.md) |
| `API-TRN-001` | Browse trainer records | [trainers.md](../../../../../requirements/applications/api-backend/functional/trainers.md) |
| `API-TRN-002` | View trainer details | [trainers.md](../../../../../requirements/applications/api-backend/functional/trainers.md) |
| `API-TRN-003` | Create trainer record | [trainers.md](../../../../../requirements/applications/api-backend/functional/trainers.md) |
| `API-TRN-004` | Update trainer record | [trainers.md](../../../../../requirements/applications/api-backend/functional/trainers.md) |
| `ADM-TRN-001` | Browse and view trainers | [trainers.md](../../../../../requirements/applications/admin-portal/functional/trainers.md) |
| `ADM-TRN-002` | Create a trainer | [trainers.md](../../../../../requirements/applications/admin-portal/functional/trainers.md) |
| `ADM-TRN-003` | Edit trainer information and status | [trainers.md](../../../../../requirements/applications/admin-portal/functional/trainers.md) |
| `API-PRG-001` | Browse programs | [programs.md](../../../../../requirements/applications/api-backend/functional/programs.md) |
| `ADM-PRG-001` | Browse programs | [programs.md](../../../../../requirements/applications/admin-portal/functional/programs.md) |
| `MEM-PRG-002` | Browse programs and courses | [programs.md](../../../../../requirements/applications/member-portal/functional/programs.md) |
| `API-ENR-001` | List enrollments | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-002` | Create enrollment | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-004` | Require enrollment details | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-005` | Authorize enrollment creation | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-006` | Verify family membership | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-010` | Initialize enrollment payment state | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-011` | Limit enrollment visibility | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-012` | Authorize enrollment detail | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-015` | Bound enrollment pagination | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-PAY-008` | Validate payment enrollment family | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-010` | Recalculate enrollment after payment creation | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-013` | Recalculate enrollment after payment update | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `ADM-ENR-001` | Browse and review enrollments | [enrollments.md](../../../../../requirements/applications/admin-portal/functional/enrollments.md) |
| `ADM-ENR-002` | Enroll a family member | [enrollments.md](../../../../../requirements/applications/admin-portal/functional/enrollments.md) |
| `ADM-RPT-003` | View enrollment report | [reports.md](../../../../../requirements/applications/admin-portal/functional/reports.md) |
| `API-ENR-007` | Restrict batch eligibility | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-008` | Prevent duplicate enrollment | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-009` | Enforce batch capacity | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-003` | Cancel enrollment | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-013` | Authorize enrollment cancellation | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-014` | Reject repeat cancellation | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `ADM-ENR-003` | Cancel an enrollment | [enrollments.md](../../../../../requirements/applications/admin-portal/functional/enrollments.md) |
