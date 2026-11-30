# Posts Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-parents-app/features/posts/posts/spec.md` so changes remain traceable across the affected applications.

## Requirements

### Requirement: MEM-POST-001 Browse group posts
The system SHALL satisfy this requirement: A member can browse posts available to their groups.

Actor: Members with access to a group.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Posts are associated with the correct group and shown in a clear order.
- **THEN** Each post preview identifies its subject and relevant publication information.
- **THEN** Empty and loading states are clear.
- **THEN** Posts from inaccessible groups are not shown.

### Requirement: MEM-POST-002 Read a post
The system SHALL satisfy this requirement: A member can open a post and read its available content.

Actor: Members with access to the post’s group.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The detail view displays the full available post content and relevant metadata.
- **THEN** A post that is unavailable or removed is not shown as if it were current.
- **THEN** The member can return to the post list.

### Requirement: UI-MEM-010-01 Stories & updates.: Screen structure
The system SHALL satisfy this requirement: The stories & updates. screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Stories & updates).

### Requirement: UI-MEM-010-02 Stories & updates.: Conditional UI states
The system SHALL satisfy this requirement: The stories & updates. screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides a clear way to move to related screens.

### Requirement: UI-MEM-010-03 Text-only post cards with read more
Post cards on the all-posts page and in the group Posts tab SHALL NOT show a decorative image block, and SHALL show the group name as text. Post content SHALL be limited to 4 lines initially; when content is longer, a Read more control SHALL expand the post on the current page and a corresponding control SHALL collapse it again.

#### Scenario: Long post
- **WHEN** a post's content is longer than 4 lines in its card
- **THEN** the content is cut after 4 lines and activating Read more expands the full content on the same page

#### Scenario: Expanded post
- **WHEN** a member has expanded a long post
- **THEN** all available content is visible, the card remains on its current page, and a collapse control can restore the 4-line preview

#### Scenario: Short post
- **WHEN** a post's content fits within 4 lines
- **THEN** no Read more link is shown

#### Scenario: Inaccessible post content
- **WHEN** post content is unavailable to the member
- **THEN** the page does not disclose the content or offer an expansion that reveals it
