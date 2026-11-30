## Why

Group managers see four equal buttons (Add member, Add post, Add event, Add poll) under the tabs on every tab. They wrap on a phone, push content down, ignore the open tab, and open generic modal forms ("Create") with no success feedback. Event end time is required with no default or ordering check, and poll options are one-per-line text.

## What Changes

- ADDED a single floating action button for managers whose action follows the open tab (New post, New event, New poll, Add member).
- ADDED event form defaults and validation (end defaults to start + 1 hour, end must be after start).
- ADDED poll option rows with add/remove and a 2–10 limit.
- ADDED success feedback: toast, switch to the matching tab, new item visible.
- REMOVED the always-visible action button row (implementation task; covered by the added requirements).
- No backend or API change.

## Assumptions (needs confirmation)

- Role rules stay as today: owner, admin and moderator can create posts, events and polls; only owner and admin can add members. TBD - requires approval if moderators should be restricted.
- End time stays required but defaults to start + 1 hour. TBD - requires approval.

## Impact

- Member app: group detail page and its create forms.
- Spec: `kcdf-parents-app/features/groups/group-detail` (ADDED only).
