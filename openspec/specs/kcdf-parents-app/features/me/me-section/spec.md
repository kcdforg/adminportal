# Me Section Specification

## Purpose
Defines the member profile and family section shell within the protected tab layout.

## Requirements

### Requirement: UI-MEM-ME-SHL-001 — Host member child screens
The me section SHALL host its profile and family child routes without losing the parent tab/navigation context.

#### Scenario: Observed behavior
- **WHEN** the member navigates among profile and family child destinations
- **THEN** the selected child renders inside the me section and other tab state remains available
