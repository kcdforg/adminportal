# Family Registration Specification

# Family Registration — Cross-application workflow

**Workflow ID:** `WF-FAMILY-REGISTRATION`
**Status:** Draft; confirm who may create families and which details are mandatory.

## Purpose
Define the behavior and observable acceptance scenarios for `common/workflows/family-registration/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: WF-FAMILY-REGISTRATION Family Registration Specification
The participating applications SHALL complete this cross-application workflow according to the journey and linked requirements below.

#### Scenario: Workflow completion
- **WHEN** an authorized actor follows the documented user journey
- **THEN** all participating applications complete their linked responsibilities
# Family Registration Specification

# Family Registration — Cross-application workflow

**Workflow ID:** `WF-FAMILY-REGISTRATION`
**Status:** Draft; confirm who may create families and which details are mandatory.

## Purpose

Describe how a family record and its member relationships are created and maintained.

## Participating requirements

- `API-FAM-001` through `API-FAM-006` — Browse, view, create, and update families and family-member relationships
- `API-MEM-001` through `API-MEM-007` — Browse, view, create, and update member profiles, logins, and entity relationships
- `ADM-MBR-001` through `ADM-MBR-007` — Admin member management
- `ADM-FAM-001` through `ADM-FAM-010` — Admin family management
- `ADM-AUTH-001` — Admin portal sign-in
- `MEM-AUTH-002` — Member portal sign-in

## User journey

1. An authorized user creates or locates a family record.
2. The user enters required family details and, when available, address information.
3. The user adds or links the appropriate member profiles and assigns each relationship.
4. The user reviews the family and its linked members for accuracy.
5. If required, an authorized administrator creates or manages portal login access for a linked member.
6. The system confirms successful changes and clearly reports any validation or permission errors.

## Acceptance criteria

- Required family and member information is clear before submission.
- A family relationship identifies both the person and their relationship to the family.
- Users cannot create invalid or unauthorized relationships.
- Changes to family membership are reflected consistently in family and member views.
- Login access can be managed separately from the family profile.

## Open questions

- Define mandatory family, address, and member information.
- Define permitted relationship types and rules for primary guardians or contacts.
- Confirm whether family registration is staff-only, member self-service, or both.
- Clarify what happens to logins, enrollments, and payment history when a family relationship changes.

## Requirement coverage

All requirements that belong to this workflow. This list is the traceability source for the workflow; application documents remain authoritative for requirement text.

| Requirement | Title | Source |
|---|---|---|
| `API-ENR-005` | Authorize enrollment creation | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENR-006` | Verify family membership | [enrollments.md](../../../../../requirements/applications/api-backend/functional/enrollments.md) |
| `API-ENT-001` | Browse entities | [entities.md](../../../../../requirements/applications/api-backend/functional/entities.md) |
| `API-FAM-001` | Browse families as administrator | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-002` | View family details | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-003` | Create family | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-004` | Update family | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-005` | Add family member association | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-006` | Update family member association | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-019` | Restrict family creation to elevated administrators | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-007` | Reject duplicate family codes | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-008` | Create family with active status | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-009` | Create optional family address | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-010` | Restrict family membership addition | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-011` | Validate family relationship type | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-012` | Validate family member role | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-013` | Reject duplicate active family membership | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-014` | Limit active primary family member | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-015` | Reactivate removed family membership | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-016` | Restrict family member updates | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-017` | Prevent duplicate member email on family update | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-FAM-018` | Soft-remove family membership | [families.md](../../../../../requirements/applications/api-backend/functional/families.md) |
| `API-GRP-021` | Require active profile when adding group member | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-GRP-026` | Validate initial group owner | [groups.md](../../../../../requirements/applications/api-backend/functional/groups.md) |
| `API-INV-005` | Accept invitation and register account | [invitations.md](../../../../../requirements/applications/api-backend/functional/invitations.md) |
| `API-MEM-005` | Create member login | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `API-MEM-006` | Maintain member login | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `API-MEM-011` | Reject duplicate member email on creation | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `API-MEM-010` | Reject duplicate member email on update | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `API-TRN-003` | Create trainer record | [trainers.md](../../../../../requirements/applications/api-backend/functional/trainers.md) |
| `ADM-DSH-001` | View administration dashboard | [dashboard.md](../../../../../requirements/applications/admin-portal/functional/dashboard.md) |
| `ADM-FAM-001` | View family list | [families.md](../../../../../requirements/applications/admin-portal/functional/families.md) |
| `ADM-FAM-002` | Search and filter families | [families.md](../../../../../requirements/applications/admin-portal/functional/families.md) |
| `ADM-FAM-003` | Create a family record | [families.md](../../../../../requirements/applications/admin-portal/functional/families.md) |
| `ADM-FAM-004` | Edit a family record | [families.md](../../../../../requirements/applications/admin-portal/functional/families.md) |
| `ADM-FAM-005` | View family detail | [families.md](../../../../../requirements/applications/admin-portal/functional/families.md) |
| `ADM-FAM-006` | Add a family member | [families.md](../../../../../requirements/applications/admin-portal/functional/families.md) |
| `ADM-FAM-007` | Edit a family member relationship | [families.md](../../../../../requirements/applications/admin-portal/functional/families.md) |
| `ADM-FAM-008` | Remove a family member | [families.md](../../../../../requirements/applications/admin-portal/functional/families.md) |
| `ADM-FAM-009` | Manage member login access for family members | [families.md](../../../../../requirements/applications/admin-portal/functional/families.md) |
| `ADM-FAM-010` | Validate family and membership data | [families.md](../../../../../requirements/applications/admin-portal/functional/families.md) |
| `ADM-MBR-002` | Search and filter members | [members.md](../../../../../requirements/applications/admin-portal/functional/members.md) |
| `ADM-MBR-006` | Validate member input | [members.md](../../../../../requirements/applications/admin-portal/functional/members.md) |
| `ADM-MBR-007` | Manage member lifecycle state | [members.md](../../../../../requirements/applications/admin-portal/functional/members.md) |
| `MEM-FAM-001` | View family information | [family.md](../../../../../requirements/applications/member-portal/functional/family.md) |
| `MEM-FAM-002` | Request a family information change | [family.md](../../../../../requirements/applications/member-portal/functional/family.md) |
| `MEM-PRO-002` | Update profile information | [profile.md](../../../../../requirements/applications/member-portal/functional/profile.md) |
| `API-MEM-001` | Browse member profiles | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `API-MEM-002` | View member profile | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `API-MEM-003` | Create member profile | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `API-MEM-004` | Update member profile | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `API-MEM-012` | Restrict member profile creation | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `API-MEM-008` | Create member profiles as active | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `API-MEM-009` | Restrict member profile updates | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
| `ADM-MBR-001` | View member list | [members.md](../../../../../requirements/applications/admin-portal/functional/members.md) |
| `ADM-MBR-003` | Open member detail | [members.md](../../../../../requirements/applications/admin-portal/functional/members.md) |
| `ADM-MBR-004` | Create a member record | [members.md](../../../../../requirements/applications/admin-portal/functional/members.md) |
| `ADM-MBR-005` | Edit a member record | [members.md](../../../../../requirements/applications/admin-portal/functional/members.md) |
| `MEM-PRO-001` | View own profile | [profile.md](../../../../../requirements/applications/member-portal/functional/profile.md) |
| `API-ENT-002` | View entity details | [entities.md](../../../../../requirements/applications/api-backend/functional/entities.md) |
| `API-ENT-003` | Create entity | [entities.md](../../../../../requirements/applications/api-backend/functional/entities.md) |
| `API-ENT-004` | Update entity | [entities.md](../../../../../requirements/applications/api-backend/functional/entities.md) |
| `API-MEM-007` | Manage member entity relations | [members.md](../../../../../requirements/applications/api-backend/functional/members.md) |
