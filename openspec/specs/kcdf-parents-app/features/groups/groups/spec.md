# Groups Specification

## Purpose
Defines the Ionic member groups-list screen, including loading, empty, error, membership and navigation behavior.

## Requirements

### Requirement: UI-MEM-GRP-LST-001 — Present community groups
The groups screen SHALL display each available group with its resolved display name, category, description, icon, member count and membership or joinability state.

#### Scenario: Groups loaded
- **WHEN** the member opens the groups screen and group data is available
- **THEN** the groups appear as navigable cards with their available identity and membership information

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
