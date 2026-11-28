# Payments And Notifications Specification

# Payments and Notifications — Cross-application workflow

**Workflow ID:** `WF-PAYMENTS-AND-NOTIFICATIONS`
**Status:** Draft; confirm payment lifecycle and notification-trigger policies.

## Purpose
Define the behavior and observable acceptance scenarios for `common/workflows/payments-and-notifications/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: WF-PAYMENTS-AND-NOTIFICATIONS Payments And Notifications Specification
The participating applications SHALL complete this cross-application workflow according to the journey and linked requirements below.

#### Scenario: Workflow completion
- **WHEN** an authorized actor follows the documented user journey
- **THEN** all participating applications complete their linked responsibilities
# Payments And Notifications Specification

# Payments and Notifications — Cross-application workflow

**Workflow ID:** `WF-PAYMENTS-AND-NOTIFICATIONS`
**Status:** Draft; confirm payment lifecycle and notification-trigger policies.

## Purpose

Describe the separate workflows for recording and reviewing payments and for sending and receiving notifications.

## Participating requirements

- `API-PAY-001` through `API-PAY-004` — Browse, view, record, and update payments
- `API-NOT-001` through `API-NOT-006` — Read, manage, send, and broadcast notifications
- Admin portal payment and notification screens
- Member portal notification experience

## Payment journey

1. An authorized staff member selects the relevant family or payment context.
2. The staff member records or updates payment details.
3. The system validates the amount, date, method, and related record according to the agreed policy.
4. The user receives confirmation and can review the updated payment history.

## Notification journey

1. An authorized staff member selects recipients or a permitted audience.
2. The staff member composes and sends a direct or broadcast notification.
3. Recipients can view the notification and manage its read state where available.
4. The sender receives a clear result for the send action.

## Acceptance criteria

- Payment actions are restricted to users with the required permission.
- Payment records remain associated with the correct family or account context.
- Notifications are sent only to the intended and permitted audience.
- Failed payment or notification actions are clearly reported and do not appear successful.
- Payment recording and notification delivery are separate actions unless an approved business rule explicitly links them.

## Open questions

- Define payment methods, refund/correction rules, and whether payment edits require an audit reason.
- Confirm whether recording a payment should trigger a receipt or notification.
- Define notification channels, delivery expectations, and handling of failed delivery.
- Confirm who can view payment details and send notifications.

## Requirement coverage

All requirements that belong to this workflow. This list is the traceability source for the workflow; application documents remain authoritative for requirement text.

| Requirement | Title | Source |
|---|---|---|
| `API-ENR-010` | Initialize enrollment payment state | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-PAY-001` | Browse payments | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-002` | View payment details | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-003` | Record payment | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-004` | Update payment | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-005` | Validate payment creation input | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-006` | Restrict payment creation to accounts administrators | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-007` | Require active family for payment | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-008` | Validate payment enrollment family | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-009` | Set payment completion timestamp | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-010` | Recalculate enrollment after payment creation | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-011` | Restrict payment updates to accounts administrators | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-012` | Reject updates to noneditable payments | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `API-PAY-013` | Recalculate enrollment after payment update | [payments.md](../../../../../requirements/applications/api-backend/functional/payments.md) |
| `ADM-DSH-001` | View administration dashboard | [dashboard.md](../../../../../requirements/applications/admin-portal/functional/dashboard.md) |
| `ADM-PAY-001` | Browse and review payments | [payments.md](../../../../../requirements/applications/admin-portal/functional/payments.md) |
| `ADM-PAY-002` | Record a payment | [payments.md](../../../../../requirements/applications/admin-portal/functional/payments.md) |
| `ADM-PAY-003` | Correct a payment record | [payments.md](../../../../../requirements/applications/admin-portal/functional/payments.md) |
| `ADM-RPT-002` | View payment report | [reports.md](../../../../../requirements/applications/admin-portal/functional/reports.md) |
| `API-NOT-001` | Read own notifications | [notifications.md](../../../../../requirements/applications/api-backend/functional/notifications.md) |
| `API-NOT-003` | Archive notification | [notifications.md](../../../../../requirements/applications/api-backend/functional/notifications.md) |
| `API-NOT-004` | Send direct notification | [notifications.md](../../../../../requirements/applications/api-backend/functional/notifications.md) |
| `API-NOT-005` | Broadcast notifications | [notifications.md](../../../../../requirements/applications/api-backend/functional/notifications.md) |
| `API-NOT-006` | Support notification sending from the admin portal | [notifications.md](../../../../../requirements/applications/api-backend/functional/notifications.md) |
| `ADM-NOT-001` | Review notifications | [notifications.md](../../../../../requirements/applications/admin-portal/functional/notifications.md) |
| `ADM-NOT-002` | Send a direct notification | [notifications.md](../../../../../requirements/applications/admin-portal/functional/notifications.md) |
| `ADM-NOT-003` | Broadcast a notification | [notifications.md](../../../../../requirements/applications/admin-portal/functional/notifications.md) |
| `API-NOT-002` | Mark notification as read | [notifications.md](../../../../../requirements/applications/api-backend/functional/notifications.md) |
