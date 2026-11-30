# Group Detail Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-parents-app/features/groups/group-detail/spec.md` so changes remain traceable across the affected applications.

## Requirements

### Requirement: MEM-GRP-001 Browse groups
The system SHALL satisfy this requirement: A member can browse groups that are visible or relevant to them.

Actor: Signed-in members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The member can distinguish groups they belong to from groups they may join or request to join.
- **THEN** Group summaries provide enough information to identify each group.
- **THEN** Private or restricted group details are not disclosed to ineligible members.

### Requirement: MEM-GRP-002 View group details
The system SHALL satisfy this requirement: A member can open an accessible group and review its details and available content.

Actor: Members with access to the selected group.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The detail page shows the group’s relevant information and membership state.
- **THEN** The member can access only content permitted by the group’s visibility rules.
- **THEN** Unavailable groups and failed requests produce clear feedback.

### Requirement: MEM-GRP-003 Manage own group membership
The system SHALL satisfy this requirement: A member can request to join or leave a group when the group’s policy permits the action.

Actor: Signed-in members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The available action matches the member’s current membership status.
- **THEN** Pending requests and completed changes are clearly distinguished.
- **THEN** Duplicate or disallowed requests are prevented with a useful explanation.

### Requirement: UI-MEM-004-01 View group information
The page SHALL show a compact header with the group display name, category, member count and description only when a description exists. It SHALL NOT show the internal group name or placeholder text for missing values. If the group cannot be opened, the member sees an unavailable state and a way back to the group list.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The page identifies the group and shows its description and membership state only where values exist.
- **THEN** If the group cannot be opened, the member sees a clear unavailable state and a way back to the group list.

#### Scenario: Group opened
- **WHEN** a member opens a group
- **THEN** the header omits empty fields and leaves most of the viewport for group content

### Requirement: UI-MEM-004-02 Access group tools
The system SHALL satisfy this requirement: Members and group managers see controls appropriate to their role.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Members can access permitted actions such as joining, leaving, or registering for an event.
- **THEN** Managers can access permitted content-management actions; the only membership action in the app is the owner changing roles (UI-MEM-004-12), and adding or removing members is done only in the admin portal (UI-MEM-004-13).
- **THEN** The screen does not imply that a restricted action is available to a member who lacks permission.

### Requirement: UI-MEM-004-03 Participate in group content
The system SHALL satisfy this requirement: A member can view and use the content tools available to the group.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Posts, polls, and events are clearly distinguished.
- **THEN** Poll options, event details, and registration or voting actions are understandable before submission.
- **THEN** The screen communicates successful actions and explains unavailable or failed actions.

### Requirement: UI-MEM-004-04 Navigate group sections
The page SHALL present Posts, Events, Polls and Members as a scrollable segment with every label fully visible or scrollable into view, and a standard back control to the group list.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Group sections have clear labels.
- **THEN** The user can return to the group list without losing the ability to navigate.

#### Scenario: Narrow screen
- **WHEN** the screen is 360px wide
- **THEN** no tab label is clipped and the active tab is visible

### Requirement: UI-MEM-004-05 Show group loading and error states
The system SHALL satisfy this requirement: The screen communicates when group information is loading, unavailable, or empty.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Loading feedback is shown while the group is retrieved.
- **THEN** A missing or inaccessible group is not displayed as an empty valid group.
- **THEN** Errors provide a clear recovery path.

### Requirement: UI-MEM-005-01 Groups: Screen structure
The system SHALL satisfy this requirement: The groups screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading.

### Requirement: UI-MEM-005-02 Groups: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions.

### Requirement: UI-MEM-005-03 Groups: Conditional UI states
The system SHALL satisfy this requirement: The groups screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen explains when data cannot be loaded or an action fails; explains when there is no content to display; provides a clear way to move to related screens.

### Requirement: UI-MEM-004-06 Leave group from overflow menu
"Leave group" SHALL be available from an overflow menu and SHALL require confirmation before the membership is removed.

#### Scenario: Leave confirmed
- **WHEN** the member chooses Leave group and confirms
- **THEN** the membership is removed and the member returns to the group list

#### Scenario: Leave cancelled
- **WHEN** the member dismisses the confirmation
- **THEN** membership is unchanged

### Requirement: UI-MEM-004-07 Consistent date display
Dates in group posts and events SHALL use one short human-readable format (for example "Sat, 26 Oct · 10:52 PM") and SHALL NOT show raw ISO or database timestamps.

#### Scenario: Event listed
- **WHEN** an event with a start time is shown
- **THEN** its date appears in the shared format

### Requirement: UI-MEM-004-08 Tab-aware create action
Group managers SHALL see one floating action button whose label and action follow the open section: New post, New event or New poll. The button SHALL NOT be shown on the Members tab. Members without a management role SHALL NOT see it, and the always-visible row of action buttons SHALL NOT be shown.

#### Scenario: Events tab
- **WHEN** a moderator opens the Events tab
- **THEN** the button reads "New event" and opens the event form

#### Scenario: Plain member
- **WHEN** a member without a management role opens any tab
- **THEN** no create action is shown

#### Scenario: Members tab
- **WHEN** any role opens the Members tab
- **THEN** no create or add action is shown

### Requirement: UI-MEM-004-09 Event form defaults and validation
The event form SHALL default the end time to one hour after the start time and SHALL reject an end time that is not after the start time with an inline message.

#### Scenario: Start chosen
- **WHEN** the manager sets a start time and leaves the end empty
- **THEN** the end time is set to start plus one hour

#### Scenario: End before start
- **WHEN** the manager submits an end time not after the start time
- **THEN** the form is not submitted and an error is shown

### Requirement: UI-MEM-004-10 Poll option entry
The poll form SHALL collect options as separate rows with add and remove controls, requiring at least 2 and allowing at most 10 options.

#### Scenario: Option limit
- **WHEN** 10 options exist
- **THEN** the add option control is disabled

### Requirement: UI-MEM-004-11 Create confirmation feedback
After a post, event, poll or member is created, the system SHALL show a success message, show the matching section and make the new item visible.

#### Scenario: Post created
- **WHEN** a manager publishes a post
- **THEN** a success message appears and the Posts tab shows the new post

### Requirement: UI-MEM-004-13 Members cannot be added or removed in the app
The Members tab SHALL NOT offer an Add member action or a Remove action to any role (owner, admin or moderator). Membership additions and removals SHALL be done only in the admin portal.

#### Scenario: Owner views members
- **WHEN** a group owner opens the Members tab
- **THEN** no Add member button and no Remove button is shown

### Requirement: UI-MEM-004-12 Owner changes roles with a long-press menu
Only the group owner SHALL be able to change a member's role, by long-pressing the member row to open a menu listing the available roles with the current role marked. Members with other roles SHALL NOT see role controls. The owner's own row SHALL NOT open the menu.

#### Scenario: Owner long-presses a member
- **WHEN** the owner long-presses a member row
- **THEN** a menu with Member, Moderator, Admin and Owner options opens and selecting one updates the role

#### Scenario: Non-owner
- **WHEN** an admin or moderator long-presses a member row
- **THEN** no role menu opens

#### Scenario: Keyboard access
- **WHEN** the owner focuses a member row and presses Enter
- **THEN** the same role menu opens

### Requirement: UI-MEM-004-14 — Expand group posts in place
Post cards in the group Posts tab SHALL initially limit long content to a preview and SHALL let the member expand the card on the current page to read the full content without navigating away.

#### Scenario: Expand long post
- **WHEN** a member activates the post card or its Read more control and the post content exceeds the preview
- **THEN** the card shows all content on the group page and exposes a control to collapse it

#### Scenario: Collapse expanded post
- **WHEN** a member activates the collapse control on an expanded post
- **THEN** the card returns to its preview without losing the member's group-page position

#### Scenario: Short post
- **WHEN** a post fits within the preview
- **THEN** the full content is shown and no Read more control is displayed

### Requirement: UI-MEM-004-15 — Provide responsive post editor space
The New post popup SHALL occupy at most 80% of the viewport height and SHALL allocate its available vertical space so the content field is large enough for editing, with the popup remaining usable on short and tall screens.

#### Scenario: New post on a typical screen
- **WHEN** a group manager opens New post
- **THEN** the popup height is responsive, does not exceed 80% of the viewport height, and the content field is taller than the title field

#### Scenario: Short viewport
- **WHEN** the popup is opened on a short screen and its fields exceed the available height
- **THEN** the form scrolls inside the popup and the close and submit actions remain reachable

#### Scenario: Invalid post submission
- **WHEN** a manager submits a post with a missing required title
- **THEN** the post is not submitted and an accessible validation message is shown without closing the popup
