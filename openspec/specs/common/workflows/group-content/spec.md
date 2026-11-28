# Group Content Specification

# Group Content — Cross-application workflow

**Workflow ID:** `WF-GROUP-CONTENT`
**Status:** Draft; confirm which group roles can publish, edit, and archive content.

## Purpose
Define the behavior and observable acceptance scenarios for `common/workflows/group-content/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: WF-GROUP-CONTENT Group Content Specification
The participating applications SHALL complete this cross-application workflow according to the journey and linked requirements below.

#### Scenario: Workflow completion
- **WHEN** an authorized actor follows the documented user journey
- **THEN** all participating applications complete their linked responsibilities
# Group Content Specification

# Group Content — Cross-application workflow

**Workflow ID:** `WF-GROUP-CONTENT`
**Status:** Draft; confirm which group roles can publish, edit, and archive content.

## Purpose

Describe how group members view and interact with announcements, polls, and events.

## Participating requirements

- `API-GRP-001` through `API-GRP-011` — Discover groups and manage group information and membership
- `API-POST-001` through `API-POST-005` — View, create, edit, and archive group announcements
- `API-POL-001` through `API-POL-004` — Create, publish, vote in, and review group polls
- `API-EVT-001` through `API-EVT-005` — Create, update, and manage event registrations
- Member portal group, post, and post-detail screens

## User journey

1. A member opens a group they are permitted to access.
2. The member views the group’s announcements, polls, and events.
3. The member opens an item to read its details and, when applicable, votes or registers for an event.
4. An authorized group manager creates or updates content and can archive items that are no longer active.
5. The system shows the resulting content or registration state and provides clear feedback when an action is unavailable.

## Acceptance criteria

- Members can view content only for groups they are allowed to access.
- Content is clearly identified by type, status, and relevant dates.
- Members cannot vote or register when an item is closed or otherwise ineligible.
- Only authorized roles can create, edit, publish, or archive group content.
- A user receives a clear result after each content action.

## Open questions

- Define who may manage content in each group and whether approval is required before publication.
- Define poll closing, vote-change, event capacity, and registration-cancellation rules.
- Confirm notification expectations when new content is published or changed.

## Requirement coverage

All requirements that belong to this workflow. This list is the traceability source for the workflow; application documents remain authoritative for requirement text.

| Requirement | Title | Source |
|---|---|---|
| `API-POST-001` | List group announcements | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-POST-002` | Read group announcement | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-POST-003` | Create group announcement | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-POST-004` | Edit group announcement | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-POST-005` | Archive group announcement | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-PST-005` | Restrict content creation to group managers | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-PST-006` | Reject content creation in inactive groups | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-PST-007` | Validate content titles | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-PST-008` | Limit content body length | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-PST-009` | Restrict unpublished content visibility | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-PST-010` | Paginate group content listings | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-PST-011` | Restrict status changes to settings managers | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-PST-012` | Archive content instead of deleting | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `API-PST-013` | Authorize content editing and archiving | [group-posts.md](../../../../../requirements/applications/api-backend/functional/group-posts.md) |
| `MEM-POST-001` | Browse group posts | [posts.md](../../../../../requirements/applications/member-portal/functional/posts.md) |
| `MEM-POST-002` | Read a post | [posts.md](../../../../../requirements/applications/member-portal/functional/posts.md) |
| `API-EVT-001` | Create group event | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-002` | Update group event | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-003` | Register for an event | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-004` | View own event registration | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-005` | Cancel own event registration | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-006` | Validate event dates | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-007` | Validate event capacity | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-008` | Require active membership to register | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-009` | Reject registration for unavailable events | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-010` | Prevent duplicate active registrations | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-011` | Enforce event registration capacity | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-012` | Reactivate cancelled registrations | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-EVT-013` | Cancel only own active registration | [group-events.md](../../../../../requirements/applications/api-backend/functional/group-events.md) |
| `API-POL-001` | Create group poll | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-002` | Update or publish group poll | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-003` | Cast or change vote | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-004` | View poll results | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-005` | Validate poll option count | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-006` | Validate individual poll options | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-007` | Require active membership to vote | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-008` | Reject voting on closed polls | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-009` | Validate selected vote options | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-010` | Enforce vote-change setting | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-011` | Restrict poll results visibility | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-012` | Prevent editing polls after voting | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
| `API-POL-013` | Count poll responses by option | [group-polls.md](../../../../../requirements/applications/api-backend/functional/group-polls.md) |
