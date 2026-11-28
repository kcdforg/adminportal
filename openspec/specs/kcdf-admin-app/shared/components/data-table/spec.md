# Data Table Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/shared/components/data-table/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: UI-ADM-SHR-DAT-001 Sort table data
The system SHALL where sorting is available, a user can sort a table by a supported column.

#### Scenario: Accepted behavior
- **WHEN** the shared element is used according to its contract
- **THEN** Sortable columns are distinguishable from non-sortable columns.
- **THEN** The current sort direction is visible.
- **THEN** Changing sort order updates the displayed records consistently.
### Requirement: UI-ADM-SHR-DAT-002 Select a table row
The system SHALL where row selection is available, a user can open or act on the selected record.

#### Scenario: Accepted behavior
- **WHEN** the shared element is used according to its contract
- **THEN** The relevant row or action clearly identifies the record.
- **THEN** A row action does not accidentally select a different record.
- **THEN** Keyboard users can reach and activate available row actions.
