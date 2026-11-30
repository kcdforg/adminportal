## Why

A 2026-11-30 walkthrough of the member app at 390×844 found the Groups screens waste space. List cards repeat "You are a member", truncate names beside a category chip and render an empty description line. The group detail header uses about 40% of the first screen, repeats the display and group name, and shows placeholder text ("No group description.", "Category: Uncategorized"). The Leave button sits beside the title, and the tab strip clips its first and last labels.

## What Changes

- MODIFIED groups list: compact rows, full name visible, category as secondary text, no repeated membership line, empty fields hidden.
- MODIFIED group detail: compact header (name, category, member count, description only when present), "Leave group" moved to an overflow menu with confirmation, scrollable non-clipping section tabs, no duplicate or placeholder fields.
- ADDED consistent date format in group content (e.g. "Sat, 26 Oct · 10:52 PM") instead of ISO text.
- No backend or API change. Events, polls and members tab redesign is out of scope (follow-up change).

## Impact

- Member app: groups list page, group detail page, shared date formatting.
- Specs: `kcdf-parents-app/features/groups/groups`, `kcdf-parents-app/features/groups/group-detail`.
- Open question: a "My groups" / "Discover" filter is TBD - requires business approval, so it is not included.
