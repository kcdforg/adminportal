# Design

## Context

The member app uses standalone Angular/Ionic pages. `PostExcerptComponent` already detects four-line overflow and is reused by the all-posts, home and group-detail views, while post cards currently navigate to the post-detail route. Group results arrive with category metadata but are rendered as one flat list. The New post form shares one modal with events and polls and currently uses an automatic-height Ionic modal with a three-row textarea. See the proposal and delta specs for the required behavior.

## Goals / Non-Goals

**Goals:**
- Provide one reusable expansion interaction for excerpted posts without requiring additional API requests.
- Keep expanded state local to each excerpt/card and preserve page position on expand and collapse.
- Group client-side results by the category name already returned by the groups API, with a deterministic fallback for uncategorized records.
- Size only the New post modal and content field responsively while retaining shared event and poll forms.
- Centralize the member app color tokens and apply strong shared-shell contrast, then align affected page styles to those tokens.

**Non-Goals:**
- Changing post permissions, routes, APIs, database data, category records or post-detail pages.
- Reworking the event and poll editor content or behavior.
- Designing a new dark theme; the app will stay visually light but remain readable when the device requests dark mode.
- Setting a formal accessibility score or numeric contrast target before the project approves one; automated and manual contrast checks will use the existing accessibility tooling where available.

## Decisions

### 1. Expand excerpts inside the card
`PostExcerptComponent` will own a per-instance expanded state and render the Read more text as a keyboard-accessible button. The card wrapper will no longer route for its entire surface on posts and group announcements; separate navigation to post detail can remain available elsewhere but clicking the card or Read more will toggle the local preview.

**Rationale:** The component already detects truncation, so expansion belongs beside that detection and avoids duplicating logic. Navigation would discard scroll position and conflicts with the requested in-page behavior. Home feed usage must preserve its existing navigation behavior unless that page is deliberately updated by follow-on work; the component will accept an explicit interaction mode to avoid an unintended cross-page change.

### 2. Group before template rendering
The groups page will transform its API response into ordered category buckets, with `category.category_name` as the key and `Community` (or an explicitly named uncategorized label) as the fallback. Sections will be generated from buckets rather than inferred in the template.

**Rationale:** Keeping grouping in page state makes category ordering and fallback behavior testable, and avoids repeated searches in the template. Re-fetching category data or changing the API is unnecessary because category metadata is already present.

### 3. Use viewport-constrained modal styles
The New post modal will receive a content-type-specific class. Ionic modal height will use a maximum of `80dvh` with `vh` fallback, and its internal section will use a column layout. The posts form/content area will flex while title, validation and actions remain reachable; `overflow-y: auto` will handle short screens. The textarea will have a responsive minimum height and flex growth.

**Rationale:** A modal-level percentage cap addresses the popup requirement, while flex allocation prevents a hard-coded pixel textarea from being unusable on small devices. Event and poll modals remain on their existing layout.

### 4. Define semantic theme tokens
Global theme variables will define a warm near-white page surface, white cards, dark green primary text and header, medium-dark secondary text, forest-green actions/selected navigation, and distinct feedback colors. Shared tab-header/footer styles and affected page colors will consume these tokens. The existing `dark.system.css` palette will be constrained by explicit application tokens so device dark-mode does not invert content into light-on-light combinations.

**Rationale:** Central tokens keep header/footer and page text coherent and make later contrast adjustments cheaper. The requested proposal colors are: forest green `#244B36`, deep text `#20382B`, secondary slate-green `#52645A`, warm page `#F4F6F1`, white surfaces `#FFFFFF`, focus blue-green `#087A70`, and danger `#A33232`.

## Risks / Trade-offs

- [Risk] Reusing the excerpt component in multiple pages could accidentally change home navigation → Mitigation: make expansion opt-in at each call site and add component/page tests for both behaviors.
- [Risk] A flexing textarea can squeeze form actions on very short viewports → Mitigation: make the modal body scrollable and verify at narrow, short, and tall viewport sizes.
- [Risk] Existing page-specific colors may override global tokens → Mitigation: update the groups, posts and shared shell styles in the same change and inspect rendered states.
- [Risk] Category casing or missing names can produce duplicate sections → Mitigation: normalize category keys only for grouping while preserving the returned display label, and use one fallback bucket.

## Migration Plan

Deploy as a member-app-only frontend release; no data migration is required. If a regression occurs, roll back the member-app bundle to the prior release because API contracts remain unchanged.
