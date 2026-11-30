## Context

[group-detail.page.html](kcdf-parents-app/src/app/groups/group-detail.page.html) renders members with a role `<select>` and a Remove button, and `fabLabel()` returns "Add member" on the Members tab. Post cards in [posts.page.html](kcdf-parents-app/src/app/posts/posts.page.html) and [post-detail.page.html](kcdf-parents-app/src/app/posts/post-detail.page.html) include a `.post-visual` decorative block. Home and group posts show full content text.

## Decisions

- Remove Remove button, `removeMember`, `canManageMembers` add-member paths, `openMemberModal` and the member modal branch from the member app; the FAB returns an empty label on the Members tab.
- Role menu: long-press (about 500 ms pointer hold, also keyboard "Enter" or the context-menu key for accessibility) on a member row opens an action sheet or popover listing roles; the current role is marked; only shown to the owner and not for the owner's own row. Selecting a role calls the existing role update API.
- Delete `.post-visual` markup and styles from the posts list and post view; show group name as a text line in the meta row.
- Read more: a shared approach using CSS line clamp of 4 lines and a check whether the text overflows (scrollHeight > clientHeight) after render; if so show a "Read more" link to `/posts/:id`. Applied on Home, all-posts and group Posts tab. Group Posts tab cards have no detail route today; the link goes to `/posts/:id`.
- Rejected: inline expand (user chose the view page); character-count heuristic (inaccurate with Tamil text and varying widths).

## Risks

- Long-press can be undiscoverable; add a short hint text under the members list for the owner.
- A group would have no way to add or remove members from the app; admin portal remains the route.
