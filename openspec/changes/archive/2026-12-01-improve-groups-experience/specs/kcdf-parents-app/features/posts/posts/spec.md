# Spec Delta

## MODIFIED Requirements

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
