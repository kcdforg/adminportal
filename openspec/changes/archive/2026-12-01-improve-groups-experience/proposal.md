# Proposal

## Why
Parents currently leave the groups or posts page to read longer content, the group-detail post editor is cramped, group discovery is not organized by category, and the shared Ionic shell uses light text on similarly light surfaces. These issues make community content harder to read and manage, particularly on mobile screens.

## What Changes

- Expand truncated group posts and posts-page cards in place so full content can be read without navigating away.
- Increase the New post modal height and give its content field responsive space, while keeping the popup within 80% of the viewport height.
- Organize the groups list into category sections with every matching group beneath its category.
- Establish a high-contrast member-app palette for page surfaces, primary text, secondary text, header, navigation footer, controls, focus states and feedback.
- Preserve the current API, membership rules and post permissions; this is a member-app presentation and interaction change.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `kcdf-parents-app/features/groups/groups`: organize available groups by category.
- `kcdf-parents-app/features/groups/group-detail`: expand post content in place and provide a viewport-responsive post editor.
- `kcdf-parents-app/features/posts/posts`: change post cards and Read more from route navigation to in-place expansion.
- `kcdf-parents-app/shared/layout/tabs`: define accessible contrast for the shared header, bottom navigation, page background and shared readable text surfaces.

## Impact

- **Apps affected:** member (`kcdf-parents-app`) only. No backend or admin application behavior changes are required.
- **Workflows:** group membership and group content in `openspec/specs/common/workflows/group-membership/` and `openspec/specs/common/workflows/group-content/`.
- The existing `PostExcerptComponent`, group list/detail templates and styles, posts list template, global theme variables and tab-shell styles will be affected.
- No API or dependency changes are planned.
