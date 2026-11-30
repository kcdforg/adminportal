# Spec Delta

## ADDED Requirements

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
