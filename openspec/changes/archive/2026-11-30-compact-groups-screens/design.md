## Context

The Ionic + Angular member app shows groups as cards and a detail page with a full metadata header. Common mobile guidance (Material and iOS) favours dense list rows, compact headers, overflow menus for destructive actions and scrollable segments.

## Decisions

- List row: name on one line, secondary line "Category · N members", icon and chevron. A Join indicator shows only for non-member groups.
- Detail header: one block with display name, "Category · N members" and description (only if non-empty). The internal group name is not shown to members.
- Destructive action: "Leave group" in a "…" menu, then a confirmation dialog.
- Tabs: `ion-segment` with `scrollable`, active tab scrolled into view, standard back control.
- Dates: one shared formatter used for group posts and events.
- Rejected: collapsing parallax header - more complexity for little gain on short content.

## Risks

- Hidden empty fields must appear as soon as they have values.
- No backend change, so no migration or API task.
