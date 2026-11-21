# Gaps and Open Items

Carried over from the removed capability traceability review. Existing requirement text is unchanged. Nothing here is approved.

## Not assigned to a workflow (intentional)

- Shared layout and component UI requirements (`applications/admin-portal/ui/layouts`, `ui/shared`).
- Technical documents (architecture, endpoints, API integration, navigation).
- `UI-MEM-006` (member Home) is an aggregate landing screen; it relates to `WF-GROUP-MEMBERSHIP` and `WF-GROUP-CONTENT` — decide whether a home screen needs its own workflow.
- `ADM-AUTH-007`, `ADM-AUTH-008`, `API-AUTH-003` gate every protected workflow and are listed under `WF-AUTHENTICATION`.

## Requirement-document inconsistencies

1. ID gaps: `API-AUTH-001/002`, `API-PRG-002`, `API-PST-001..004`, `ADM-AUTH-002..006`, `MEM-AUTH-001, 003..008`, `MEM-PRG-001`. Do not reuse without a decision.
2. [group-posts.md](../applications/api-backend/functional/group-posts.md) mixes prefixes `API-POST-001..005` and `API-PST-005..013`.
3. Numbering is not in document order for `API-GRP-033/034`, `API-FAM-019`, `API-MEM-011/012`.
4. Near-duplicates kept as separate requirements: `API-GRP-012/030`, `013+014/031`, `015/032`, `016/024`, `017/025`.
5. UI IDs are screen-level with sub-IDs (`UI-ADM-003-01..08`).
6. `API-ATT-004..011` and `API-ENR-004..015` are validation details kept atomic.

## Behavior found in source with no requirement

| # | Gap | Workflow |
|---|---|---|
| 1 | Member notifications screen (route `notifications`) | `WF-PAYMENTS-AND-NOTIFICATIONS` |
| 2 | Member invitation acceptance screen (route `invitations/:code`) | `WF-INVITATIONS` |
| 3 | Member voting and event registration only appear in `UI-MEM-004` criteria; no `MEM-*` requirement | `WF-GROUP-CONTENT` |
| 4 | Admin posts/events/polls management only listed as UI actions in `UI-ADM-015`; no `ADM-*` requirement | `WF-GROUP-CONTENT` |
| 5 | Entities and member-entity relations have API requirements but no UI requirement | `WF-FAMILY-REGISTRATION` |

## Source observations (not confirmed defects)

1. The admin app has no route for `/admins`, `/invitations`, `/entities` (API-only; product decision needed).
2. No OTP or self-registration code exists in the backend.
3. `notifications.type` accepts `push`/`email` without a delivery integration.
4. Payments are manually recorded; no gateway.
5. `sample-content.ts` in the member app is not imported anywhere (possible dead file).
6. `API-ENR-007` says "open for enrollment"; code allows batch status `upcoming` or `active`.
7. The member app has no enrollment, payment or attendance screens although the API allows primary members to enroll.
