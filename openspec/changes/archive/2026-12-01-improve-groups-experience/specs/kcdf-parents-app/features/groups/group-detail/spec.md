# Spec Delta

## ADDED Requirements

### Requirement: UI-MEM-004-14 — Expand group posts in place
Post cards in the group Posts tab SHALL initially limit long content to a preview and SHALL let the member expand the card on the current page to read the full content without navigating away.

#### Scenario: Expand long post
- **WHEN** a member activates the post card or its Read more control and the post content exceeds the preview
- **THEN** the card shows all content on the group page and exposes a control to collapse it

#### Scenario: Collapse expanded post
- **WHEN** a member activates the collapse control on an expanded post
- **THEN** the card returns to its preview without losing the member's group-page position

#### Scenario: Short post
- **WHEN** a post fits within the preview
- **THEN** the full content is shown and no Read more control is displayed

### Requirement: UI-MEM-004-15 — Provide responsive post editor space
The New post popup SHALL occupy at most 80% of the viewport height and SHALL allocate its available vertical space so the content field is large enough for editing, with the popup remaining usable on short and tall screens.

#### Scenario: New post on a typical screen
- **WHEN** a group manager opens New post
- **THEN** the popup height is responsive, does not exceed 80% of the viewport height, and the content field is taller than the title field

#### Scenario: Short viewport
- **WHEN** the popup is opened on a short screen and its fields exceed the available height
- **THEN** the form scrolls inside the popup and the close and submit actions remain reachable

#### Scenario: Invalid post submission
- **WHEN** a manager submits a post with a missing required title
- **THEN** the post is not submitted and an accessible validation message is shown without closing the popup
