## ADDED Requirements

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
