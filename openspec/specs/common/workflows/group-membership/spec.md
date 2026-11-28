# Group Membership Specification

# Group Membership — Cross-application workflow

**Workflow ID:** `WF-GROUP-MEMBERSHIP`
**Status:** Draft; confirm membership approval and removal policies.

## Purpose
Define the behavior and observable acceptance scenarios for `common/workflows/group-membership/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: WF-GROUP-MEMBERSHIP Group Membership Specification
The participating applications SHALL complete this cross-application workflow according to the journey and linked requirements below.

#### Scenario: Workflow completion
- **WHEN** an authorized actor follows the documented user journey
- **THEN** all participating applications complete their linked responsibilities
# Group Membership Specification

# Group Membership — Cross-application workflow

**Workflow ID:** `WF-GROUP-MEMBERSHIP`
**Status:** Draft; confirm membership approval and removal policies.

## Purpose

Describe how a member discovers a group, joins or leaves it, and how an authorized manager maintains membership.

## Participating requirements

- `API-GRP-001` through `API-GRP-011` — Browse groups, request or change membership, and manage group roles
- Member portal group list and group-detail screens

## User journey

1. A member views groups available to them.
2. The member requests to join a group or joins directly if the group permits it.
3. If approval is required, the member can see that the request is pending.
4. An authorized manager reviews membership and updates member access or role as permitted.
5. A member or authorized manager can remove membership under the agreed policy.
6. The portal reflects the current membership state and explains unavailable actions.

## Acceptance criteria

- A user can distinguish groups they belong to from groups they may join.
- Join requests show whether they are pending, approved, or declined.
- Users cannot change another person’s membership unless their role allows it.
- Leaving or removal updates access to group-only content consistently.
- Duplicate requests and invalid membership changes are handled clearly.

## Open questions

- Confirm whether joining requires approval, is automatic, or varies by group.
- Define who can remove a member or change a group role.
- Define whether a member may rejoin after leaving or being removed.

## Requirement coverage

All requirements that belong to this workflow. This list is the traceability source for the workflow; application documents remain authoritative for requirement text.

| Requirement | Title | Source |
|---|---|---|
| `API-EVT-001` | Create group event | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-POL-001` | Create group poll | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POST-003` | Create group announcement | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-PST-006` | Reject content creation in inactive groups | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-PST-013` | Authorize content editing and archiving | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-GRP-003` | Create group | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-004` | Update group | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-005` | Browse group categories | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-006` | Manage group categories | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-033` | Restrict group creation to administrators | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-034` | Require active group category | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-026` | Validate initial group owner | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-027` | Default new group visibility to public | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-028` | Create group as active | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-029` | Assign initial group owner | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `ADM-GRP-002` | Create and update groups | [groups.md](../../../../../requirements/applications/admin-portal/functional/groups.md) |
| `API-GRP-001` | Browse groups | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-002` | View group details | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-007` | Request to join group | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-008` | Leave group | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-012` | Restrict direct group joining to parents | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-013` | Restrict direct joining to active groups | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-014` | Restrict direct joining to public groups | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-030` | Restrict direct group joining to parents | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-031` | Allow direct joining of active public groups | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `ADM-GRP-001` | Browse and view groups | [groups.md](../../../../../requirements/applications/admin-portal/functional/groups.md) |
| `MEM-GRP-001` | Browse groups | [groups.md](../../../../../requirements/applications/member-portal/functional/groups.md) |
| `MEM-GRP-002` | View group details | [groups.md](../../../../../requirements/applications/member-portal/functional/groups.md) |
| `API-EVT-008` | Require active membership to register | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-POL-007` | Require active membership to vote | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-PST-005` | Restrict content creation to group managers | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-GRP-009` | Manage group membership | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-010` | Find eligible group member candidates | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-011` | Change group member role | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-016` | Reject duplicate active group membership | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-018` | Validate member ID when adding group member | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-019` | Validate role when adding group member | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-020` | Authorize assigned group role | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-021` | Require active profile when adding group member | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `ADM-GRP-003` | Manage group membership and roles | [groups.md](../../../../../requirements/applications/admin-portal/functional/groups.md) |
| `MEM-GRP-003` | Manage own group membership | [groups.md](../../../../../requirements/applications/member-portal/functional/groups.md) |
| `API-GRP-015` | Reject banned group member rejoining | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-017` | Reactivate eligible former group membership | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-022` | Reject banned target on group add | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-023` | Reactivate eligible group membership on add | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-032` | Reject joining when banned | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-024` | Reject duplicate active membership | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-025` | Restore prior group membership | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
