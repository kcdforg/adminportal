# Tasks

## 1. Expand post content in place

- [x] 1.1 Update the reusable post excerpt interaction to support opt-in expansion, collapse and accessible keyboard controls; verify focused component tests cover long and short content.
- [x] 1.2 Enable in-place expansion on the all-posts cards and group Posts tab while preserving the existing behavior on pages that do not opt in; verify page/component tests assert no navigation on Read more and correct restored preview state.

## 2. Organize the groups list

- [x] 2.1 Transform group API results into ordered category sections with a fallback category and render each group under its category; verify unit tests cover multiple categories, repeated categories and missing category data.
- [x] 2.2 Add category-section styles and accessible headings while preserving loading, error, empty and navigation behavior; verify the groups-page tests and narrow viewport rendering pass.

## 3. Improve the New post popup

- [x] 3.1 Add a post-only modal class with an 80% viewport-height cap, flexing/scrolling content and a responsive textarea; verify behavior at short and tall viewport sizes and that actions remain reachable.
- [x] 3.2 Keep title validation and close/submit behavior intact inside the responsive form; verify invalid submission displays the message without closing the modal and valid submission still follows the existing creation flow.

## 4. Apply the contrast palette

- [x] 4.1 Define semantic member-app color tokens for page/card surfaces, primary and secondary text, actions, focus, navigation and feedback; verify the token definitions cover light and system-dark appearance modes.
- [x] 4.2 Apply the dark forest-green header and high-contrast bottom tab bar, then align affected posts, groups and group-detail surfaces to the tokens; verify keyboard focus, selected navigation, error and disabled states remain visibly distinct.
- [x] 4.3 Add or update focused UI tests for the proposed palette and contrast-critical states; verify the member app test command passes for the affected specs.

## 5. Validate the member app change

- [x] 5.1 Run the relevant member-app unit tests, lint and production build using the scripts defined in `kcdf-parents-app/package.json`; verify all commands pass without warnings introduced by this change.
- [x] 5.2 Inspect the groups list, group detail/New post modal and posts page at mobile and desktop widths, including light and system-dark preferences; verify all delta scenarios are observable and no light-on-light text remains.

## Workflow follow-up

- Archive the change after implementation approval and successful validation.
- Sync the archived delta specs into the main specs and verify the archived OpenSpec result.
