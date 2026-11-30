## Context

[group-detail.page.html](kcdf-parents-app/src/app/groups/group-detail.page.html) renders a `group-actions` row guarded by `isGroupManager()` and opens one `ion-modal` per `activeModal` type. Create calls already exist in the API service; only the presentation changes.

## Decisions

- Use `ion-fab` bottom-right above the tab bar, visible only when `isGroupManager()` (Members tab: `canManageMembers()`). Its label and handler depend on `activeSection`.
- Keep `ion-modal` but present it as a sheet/full-height with a header holding Cancel and a titled primary button; reuse the existing form model.
- Event form: set `end_at` to start + 1 hour when start changes and end is empty or earlier; block submit when end <= start with an inline error.
- Poll form: replace the options textarea with an array of inputs, "Add option" button, minimum 2 and maximum 10; map back to the existing payload.
- After save: close modal, show an `ion-toast`, switch `activeSection` to the matching tab and reload it.
- Rejected: a speed-dial action sheet with all four actions — extra tap for the common case.

## Risks

- FAB can cover the last list item; add bottom padding to the content.
- Role rules unchanged, so no permission regression.
