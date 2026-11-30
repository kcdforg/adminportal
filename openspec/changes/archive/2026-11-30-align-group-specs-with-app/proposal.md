## Why

After `member-roles-and-post-previews`, two group-detail requirements still describe behaviour the app no longer has: `UI-MEM-004-08` offers an "Add member" button to owners and admins, and `UI-MEM-004-02` says managers can access membership actions. They contradict `UI-MEM-004-12` and `UI-MEM-004-13`.

## What Changes

- MODIFIED `UI-MEM-004-08`: the tab-aware button covers New post, New event and New poll only; nothing on the Members tab.
- MODIFIED `UI-MEM-004-02`: managers get content-management actions; the only membership action in the app is the owner changing roles. Adding and removing members are admin-portal only.
- Documentation-only alignment; no application code change.

## Impact

- Spec: `kcdf-parents-app/features/groups/group-detail` only.
