# Dialog Specification

## Purpose
Defines shared dialog lifecycle behavior for the admin portal.

## Requirements

### Requirement: ADM-CORE-SVC-DLG-001 — Provide a consistent dialog lifecycle
The dialog service SHALL open typed dialog content, provide caller data, and resolve the result when the dialog closes.

#### Scenario: Observable contract
- **WHEN** a feature opens a supported dialog and later closes it
- **THEN** the dialog receives its data and the caller receives the close result once
