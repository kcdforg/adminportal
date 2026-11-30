## 1. Members tab

- [x] 1.1 Remove Remove button, removeMember and the Add member FAB/modal path from the group page
- [x] 1.2 Replace role dropdown with owner-only long-press menu (keyboard Enter supported; no menu on owner's own row)
- [x] 1.3 Add owner hint text about long-press

## 2. Posts

- [x] 2.1 Remove `.post-visual` from posts list and post view; show group name as text
- [x] 2.2 Shared 4-line clamp with overflow detection and Read more link to `/posts/:id` on Home, all-posts and group Posts tab

## 3. Verify

- [x] 3.1 Build and lint member app; test as owner, admin, moderator and plain member with screenshots at 390×844 (long and short posts, Tamil text)
- [x] 3.2 Run `openspec validate member-roles-and-post-previews`
