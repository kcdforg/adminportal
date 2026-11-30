## ADDED Requirements

### Requirement: UI-MEM-010-03 Text-only post cards with read more
Post cards on the all-posts page and in the group Posts tab SHALL NOT show a decorative image block, and SHALL show the group name as text. Post content SHALL be limited to 4 lines; when content is longer, a "Read more" link SHALL open the post view page.

#### Scenario: Long post
- **WHEN** a post's content is longer than 4 lines in its card
- **THEN** the content is cut after 4 lines and a Read more link opens the post view page

#### Scenario: Short post
- **WHEN** a post's content fits within 4 lines
- **THEN** no Read more link is shown
