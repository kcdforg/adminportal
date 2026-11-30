## ADDED Requirements

### Requirement: UI-MEM-004-08 Tab-aware create action
Group managers SHALL see one floating action button whose label and action follow the open section: New post, New event, New poll, or Add member (owners and admins only). Members without a management role SHALL NOT see it, and the always-visible row of four action buttons SHALL NOT be shown.

#### Scenario: Events tab
- **WHEN** a moderator opens the Events tab
- **THEN** the button reads "New event" and opens the event form

#### Scenario: Plain member
- **WHEN** a member without a management role opens any tab
- **THEN** no create action is shown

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
