# Groups Specification

## Purpose
Defines the Ionic member groups-list screen, including loading, empty, error, membership and navigation behavior.

## Requirements

### Requirement: UI-MEM-GRP-LST-001 — Present community groups
The groups screen SHALL display each available group as a compact row with its display name fully visible where space allows, a secondary line of category and member count, and an icon. Empty fields and repeated membership text SHALL NOT be shown; a Join indicator SHALL appear only for groups the member has not joined.

#### Scenario: Groups loaded
- **WHEN** the member opens the groups screen and group data is available
- **THEN** each group appears as a navigable compact row without empty description lines or a repeated "You are a member" label

#### Scenario: Long group name
- **WHEN** a group name is longer than one line
- **THEN** the name is not truncated by a category chip

### Requirement: UI-MEM-GRP-LST-002 — Represent list states
The groups screen SHALL show distinct loading, error and empty states without presenting stale group cards as loaded content.

#### Scenario: Request states
- **WHEN** group loading starts, fails, or returns no records
- **THEN** the screen displays the corresponding loading, accessible error, or empty message

### Requirement: UI-MEM-GRP-LST-003 — Open a group
The groups screen SHALL open the selected group's detail route when a member activates its card.

#### Scenario: Group selection
- **WHEN** a member activates a group card
- **THEN** the application navigates to that group's detail screen
