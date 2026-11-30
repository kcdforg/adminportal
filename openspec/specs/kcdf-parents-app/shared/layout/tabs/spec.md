# member-ui-layouts Specification

## Purpose
Define the Ionic tab shell structure, navigation, user actions, and visible state behavior for the member application.

## Requirements

### Requirement: UI-MEM-011-01 Tabs: Screen structure
The system SHALL satisfy this requirement: The tabs screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading.

### Requirement: UI-MEM-011-02 Tabs: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Home; Groups; Courses; Posts; Open profile menu; My profile; Sign out.

### Requirement: UI-MEM-011-03 Tabs: Navigation
The system SHALL satisfy this requirement: The user can navigate to related screens from this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user can navigate to the relevant area (/home; /groups; /courses; /posts; /me).

### Requirement: UI-MEM-011-04 Tabs: Conditional UI states
The system SHALL satisfy this requirement: The tabs screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides a clear way to move to related screens.

### Requirement: UI-MEM-011-05 — Use a high-contrast member-app palette
The member application SHALL use dark text on light page and card surfaces, white text on the dark header and selected navigation surfaces, and distinct accessible colors for secondary information, links, focus indicators, danger states and disabled states.

#### Scenario: Readable page content
- **WHEN** a member views any standard page or card in the member application
- **THEN** primary content uses dark green text on a light warm-gray or white surface and secondary text remains visually distinct without becoming washed out

#### Scenario: Dark-mode preference
- **WHEN** the device reports a dark appearance preference
- **THEN** the member application continues to present the same readable contrast relationships and does not render light text on a light surface

#### Scenario: Invalid or unavailable state
- **WHEN** the application displays an error or unavailable action
- **THEN** the message and control use a distinct high-contrast state color with text, not color alone, conveying the state

### Requirement: UI-MEM-011-06 — Provide contrasting shared navigation chrome
The shared header SHALL use a dark forest-green surface with white branding and controls, while the footer tab bar SHALL use a white surface with dark inactive labels and a dark forest-green selected label and icon.

#### Scenario: Header displayed
- **WHEN** the shared app shell is visible
- **THEN** menu, brand and profile controls remain clearly readable against the dark header

#### Scenario: Footer navigation selected
- **WHEN** a bottom tab is selected
- **THEN** the selected state is visibly distinct from inactive tabs by text weight and icon/label color without relying on a pale color

#### Scenario: Keyboard focus
- **WHEN** a keyboard user focuses a navigation or menu control
- **THEN** a visible high-contrast focus indicator surrounds the control
