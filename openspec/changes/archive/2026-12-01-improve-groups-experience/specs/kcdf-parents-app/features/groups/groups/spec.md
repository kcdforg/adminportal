# Spec Delta

## ADDED Requirements

### Requirement: UI-MEM-GRP-LST-004 — Group available groups by category
The groups list SHALL display one visible section for each category represented by the available groups, with each group listed under its own category and the category heading shown once.

#### Scenario: Multiple categorized groups
- **WHEN** available groups include multiple categories and multiple groups in one category
- **THEN** the page shows category sections in a consistent order and every group appears only beneath its category

#### Scenario: Missing category
- **WHEN** an available group has no category name
- **THEN** the group appears in a clearly labeled fallback category and remains navigable

#### Scenario: No groups in a category
- **WHEN** a category has no groups available to the member
- **THEN** the groups page does not show an empty category section
