## MODIFIED Requirements

### Requirement: UI-MEM-004-02 Access group tools
The system SHALL satisfy this requirement: Members and group managers see controls appropriate to their role.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Members can access permitted actions such as joining, leaving, or registering for an event.
- **THEN** Managers can access permitted content-management actions; the only membership action in the app is the owner changing roles (UI-MEM-004-12), and adding or removing members is done only in the admin portal (UI-MEM-004-13).
- **THEN** The screen does not imply that a restricted action is available to a member who lacks permission.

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
