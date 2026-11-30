## MODIFIED Requirements

### Requirement: UI-MEM-004-01 View group information
The page SHALL show a compact header with the group display name, category, member count and description only when a description exists. It SHALL NOT show the internal group name or placeholder text for missing values. If the group cannot be opened, the member sees an unavailable state and a way back to the group list.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The page identifies the group and shows its description and membership state only where values exist.
- **THEN** If the group cannot be opened, the member sees a clear unavailable state and a way back to the group list.

#### Scenario: Group opened
- **WHEN** a member opens a group
- **THEN** the header omits empty fields and leaves most of the viewport for group content

### Requirement: UI-MEM-004-04 Navigate group sections
The page SHALL present Posts, Events, Polls and Members as a scrollable segment with every label fully visible or scrollable into view, and a standard back control to the group list.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Group sections have clear labels.
- **THEN** The user can return to the group list without losing the ability to navigate.

#### Scenario: Narrow screen
- **WHEN** the screen is 360px wide
- **THEN** no tab label is clipped and the active tab is visible

## ADDED Requirements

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
