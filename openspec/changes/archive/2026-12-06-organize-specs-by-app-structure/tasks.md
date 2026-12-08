# Tasks

## 1. Inventory and mapping

- [x] 1.1 Inventory all existing OpenSpec requirement IDs and their current spec paths; verify the resulting count is 460 current main-spec IDs, plus 13 existing legacy shared/layout IDs omitted during initial migration (473 total).
- [x] 1.2 Inventory admin routed screens, reusable components, layouts, services, guards, interceptors, stores and pipes; verify every Angular source area is mapped or explicitly marked as not behavior-bearing.
- [x] 1.3 Inventory Ionic routed pages, reusable UI components, layouts/tabs, services, guards and core logic; verify every Ionic source area is mapped or explicitly marked as not behavior-bearing.
- [x] 1.4 Produce an `old path -> new path -> requirement IDs` manifest; verify every old path and ID appears exactly once.

## 2. Reorganize application specs

- [x] 2.1 Move backend specs into `openspec/specs/api-backend-php/<domain>/spec.md`; verify `openspec validate --specs` passes and backend requirement IDs are unchanged.
- [x] 2.2 Create admin screen specs under `kcdf-admin-app/features/<feature>/<screen>/`; combine each screen's UI and functional requirements and verify all current admin UI/functional IDs are present once.
- [x] 2.3 Create Ionic page specs under `kcdf-parents-app/features/<feature>/<screen>/`; combine each page's UI and functional requirements and verify all current member UI/functional IDs are present once.
- [x] 2.4 Create admin and Ionic shared component specs under `shared/components/`; verify screen specs reference shared IDs/paths instead of duplicating component behavior.
- [x] 2.5 Create admin and Ionic shared core specs under `shared/core/{services,guards,interceptors,pipes,state,models,bootstrap,routing}` as applicable; verify each behavior-bearing core unit has a mapped spec and code-only models are omitted.
- [x] 2.6 Create shared layout specs under `shared/layout/`; verify sidebar, main shell and Ionic tabs/navigation behavior is represented once.

## 3. Common specs and guidance

- [x] 3.1 Move cross-app workflows into `openspec/specs/common/workflows/<workflow>/spec.md`; verify each workflow names its participating application requirement IDs.
- [x] 3.2 Move shared NFR specs into `openspec/specs/common/nfr/<category>/spec.md`; verify all NFR IDs and workflow applicability are preserved.
- [x] 3.3 Update `openspec/config.yaml`, `.github/copilot-instructions.md` and `openspec/README.md` with the new placement rules; verify a sample screen change is directed to screen, component and core delta specs as appropriate.
- [x] 3.4 Generate broken-link and duplicate-ID checks; verify there are no broken paths or duplicate requirement IDs.

## 4. Integration verification

- [x] 4.1 Run `openspec validate --all`; verify all specs and changes pass validation.
- [x] 4.2 Compare the post-migration ID manifest with the pre-migration manifest; verify removals and requirement-ID changes are zero; additions are exactly the 13 omitted legacy shared/layout IDs and 9 existing WF identifiers converted into workflow specs.
- [x] 4.3 Review the resulting file tree against both Angular project structures and the workflow index; verify no requirement is placed only by filename when a screen/component/core owner exists.

## Workflow follow-up

- Review and approve this organization-only proposal.
- Apply the migration in a separate OpenSpec apply step; no application code is included.
- Archive the change after validation and ID-inventory checks pass.
