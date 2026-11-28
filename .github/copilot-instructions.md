# Copilot Development Workflow (OpenSpec)

Requirements live in `openspec/specs/` and changes are managed with OpenSpec (`openspec/changes/`). Project conventions are in `openspec/config.yaml`.

1. For a new feature or a behavior change, start with an OpenSpec change (`/openspec-propose "<idea>"`, or `openspec new change <name>`). Read the affected specs using the application structure in `openspec/specs/`: backend domain, `<app>/features/<feature>/<screen>`, `<app>/shared/components`, `<app>/shared/layout`, `<app>/shared/core`, `common/workflows`, `common/nfr` and the cross-app flow in `requirements/workflows/` first.
2. Ask the user about missing business rules; do not assume them. Do not invent numeric targets — write "TBD - requires approval".
3. A screen change keeps UI and functional requirements together. Reusable component and core logic are changed in their own shared specs. A change contains `proposal.md`, delta specs (ADDED / MODIFIED / REMOVED requirements), `design.md` (when needed) and `tasks.md`. Run `openspec validate <change>` before asking for approval.
4. Do not edit application code until the user explicitly approves the change and asks to implement it. If approval is ambiguous, ask.
5. Implement with `/openspec-apply-change`, in order: DB migration, API, admin portal, member app. Tick tasks only after the relevant build, lint and tests pass.
6. When done, archive with `/openspec-archive-change` so delta specs merge into `openspec/specs/`. Do not mark work complete if checks fail; leave the change open and say what remains.
7. Keep requirement IDs stable; never reuse or renumber them. Retired: `CAP-001`…`CAP-051`, `MOD-001`…`MOD-011`.

Stack rules: backend stays simple procedural PHP (no Composer, no classes); admin portal uses Tailwind only; member app is Ionic + Angular.

Documentation-only or non-behavioral work does not need an OpenSpec change. `requirements/` is the frozen legacy copy (workflows, technical docs, change history); do not edit its functional, UI or NFR files — change `openspec/specs/` instead.
