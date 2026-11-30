## Why

Group members management in the member app is too powerful and cluttered: owners, admins and moderators can remove members, role change is a per-row dropdown, and an "Add member" button is shown. Post cards carry a decorative image block that wastes space, and long posts are shown in full, making lists long.

## What Changes

- Group Members tab: remove the "Remove" action and the "Add member" floating button/modal for everyone in the member app (member removal and adding stay in the admin portal).
- Role change: owner only, via a long-press menu on a member row (WhatsApp-style) listing Member, Moderator, Admin, Owner options replacing the dropdown.
- Posts: remove the decorative image block from post cards (group posts tab is text-only already; all-posts list and post view page have a visual block). The group name remains as text.
- Posts everywhere (group Posts tab, all-posts page, Home): content is limited to 4 lines in cards; when longer, a "Read more" link opens the post view page.
- No backend or API change.

## Impact

- Member app: group detail page (members tab, floating button), posts list, post detail, home page, shared styles.
- Specs: `kcdf-parents-app/features/groups/group-detail`, `posts/posts`, `posts/post-detail`, `home/home`.
- Decisions confirmed by the requester: removal not available in the app; roles changeable by owner only; long-press trigger; Read more opens the view page; 4-line limit; images removed on all post cards.
- Note: the existing requirement text that says managers can access "permitted membership actions" (`UI-MEM-004-02`) and the earlier `UI-MEM-004-08` Add member button are superseded for the member app by the ADDED requirements here.
