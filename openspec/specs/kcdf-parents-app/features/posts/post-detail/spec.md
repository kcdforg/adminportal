# Post Detail Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-parents-app/features/posts/post-detail/spec.md` so changes remain traceable across the affected applications.

## Requirements

### Requirement: UI-MEM-009-01 Read a post
The system SHALL satisfy this requirement: A member with access can open a post and read its available content.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The page identifies the post and displays its content and relevant publication information.
- **THEN** Content is shown only when the member has access to its group.
- **THEN** An unavailable post is not displayed as if it were current.

### Requirement: UI-MEM-009-02 Return to posts
The system SHALL satisfy this requirement: A member can return to the post list from the detail screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The return action is clearly labeled.
- **THEN** The member can return to the list after viewing a post or seeing an unavailable state.

### Requirement: UI-MEM-009-03 Navigate to the post list
The system SHALL satisfy this requirement: A member can navigate back to the post list from the detail screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The destination is clearly identified.
- **THEN** The member can return to the list after viewing a post or seeing an unavailable state.

### Requirement: UI-MEM-009-04 Handle post loading and unavailable states
The system SHALL satisfy this requirement: The screen explains when a post is loading or cannot be shown.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Loading feedback is shown while the post is retrieved.
- **THEN** Missing, archived, or inaccessible posts have a clear message.
- **THEN** The screen provides a safe way back to the post list.

### Requirement: UI-MEM-009-05 No decorative image on the post view
The post view page SHALL NOT show a decorative image block and SHALL show the group name as text with the post date.

#### Scenario: Open a post
- **WHEN** a member opens a post
- **THEN** the title, group name, date and full content are shown without an image block
