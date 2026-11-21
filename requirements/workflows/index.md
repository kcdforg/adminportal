# Workflows — primary organising unit

Workflows describe end-to-end business functionality across the API backend, admin portal and member portal. They are the primary way to find and change requirements. Application documents under `applications/` remain the authoritative requirement text; each workflow lists the requirements that belong to it in its **Requirement coverage** table.

| Workflow | Document | Applications involved |
|---|---|---|
| `WF-AUTHENTICATION` | [authentication.md](./authentication.md) | API, admin, member |
| `WF-FAMILY-REGISTRATION` | [family-registration.md](./family-registration.md) | API, admin, member |
| `WF-INVITATIONS` | [invitations.md](./invitations.md) | API, admin, member |
| `WF-PROGRAM-ENROLLMENT` | [program-enrollment.md](./program-enrollment.md) | API, admin, member |
| `WF-SESSION-ATTENDANCE` | [session-attendance.md](./session-attendance.md) | API, admin |
| `WF-PAYMENTS-AND-NOTIFICATIONS` | [payments-and-notifications.md](./payments-and-notifications.md) | API, admin, member |
| `WF-GROUP-MEMBERSHIP` | [group-membership.md](./group-membership.md) | API, admin, member |
| `WF-GROUP-CONTENT` | [group-content.md](./group-content.md) | API, admin, member |
| `WF-REPORTING-AND-AUDIT` | [reporting-and-audit.md](./reporting-and-audit.md) | API, admin |

## Rules

- A new feature starts as a workflow (or a change to one); requirements for each affected application are derived from it.
- Every functional requirement should appear in the coverage table of at least one workflow. Shared layout/component UI requirements and technical documents are cross-cutting and intentionally not assigned.
- Shared non-functional requirements live in [../non-functional/](../non-functional/index.md) and name the workflows they apply to.
- There is no separate capability layer. The former `capabilities/` catalog (`CAP-nnn`, `MOD-nnn`) was removed on 2026-11-21; its requirement mappings were merged into the workflow coverage tables and its gap findings are in [gaps-and-open-items.md](./gaps-and-open-items.md).
- Retired identifiers `CAP-001`…`CAP-051` and `MOD-001`…`MOD-011` must not be reused.

Open gaps and inconsistencies: [gaps-and-open-items.md](./gaps-and-open-items.md).
