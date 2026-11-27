> **Legacy notice (2026-11-27):** Requirement specifications moved to [`openspec/specs/`](../openspec/specs) and are now managed with OpenSpec. This folder is frozen: functional, UI and non-functional files are kept for reference only. Still maintained here: `workflows/` (cross-app flows and gaps) and `applications/*/technical/`. Workflow: see `.github/copilot-instructions.md`.

# KCDF Parents — working requirements

This folder contains human-readable working requirements for planning, stakeholder review, and backlog refinement. These documents describe intended product behavior; they are not proof that the behavior is implemented or approved for production.

## Folder structure

- `applications/<app>/functional/`: user and business behavior grouped by domain
- `applications/<app>/technical/`: technical constraints and integration context
- `applications/<portal>/ui/`: screen, layout, and shared-component behavior
- `workflows/`: primary organising unit — end-to-end business functionality across applications ([index](workflows/index.md)); each workflow lists its requirements and shared gaps are in [gaps-and-open-items](workflows/gaps-and-open-items.md)
- `tracking/`: requirement changes and implementation status
- `non-functional/`: shared non-functional requirements ([baseline and proposals](non-functional/index.md)) and the [audit](non-functional/audit.md)

## Workflows and non-functional requirements

- Workflows group business functionality across applications and list the requirements that belong to them. Application requirements remain the authoritative functional specifications, and UI documents describe screens. There is no separate capability layer.
- Shared NFRs (`NFR-<category>-nnn`) are defined once in `non-functional/index.md`; application documents should reference them rather than restate them.
- Part A of the NFR index is verified existing behavior (confirmed by code inspection, not by test execution). Part B is **proposed** and not approved; targets not yet agreed are marked "TBD — requires approval". Proposed changes follow `tracking/README.md`.

## Status

The requirements are working drafts. Each requirement should have a clear actor, expected behavior, applicable conditions, and testable acceptance criteria. Product decisions that have not been confirmed should be marked as open questions rather than silently assumed.

## Documentation style

Use plain language and keep product behavior separate from implementation details. Each requirement should answer:

- Who is the actor?
- What behavior is expected?
- What conditions or restrictions apply?
- What observable outcome demonstrates that it works?

Use acceptance criteria that can be checked without knowing the source-code implementation. Capture unresolved decisions in an **Open questions** section. Do not use source-code snippets or source-audit evidence as acceptance criteria. Technical implementation notes belong in the technical documents.

Suggested status values:

- **Draft:** written but not yet reviewed by stakeholders.
- **Needs decision:** one or more product or policy questions remain open.
- **Approved:** explicitly accepted by the product owner.

Implementation and test status should be tracked separately from requirement approval.

## Current focus

The requirement set covers authentication, programs, batches, enrollments, payments, groups, members, families, attendance, and admin/member portal screens. Review domain coverage and open decisions with stakeholders before treating this collection as a complete product baseline.
