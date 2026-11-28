# Toast Specification

## Purpose
Defines shared result-message behavior for the admin portal.

## Requirements

### Requirement: ADM-CORE-SVC-TOA-001 — Show action feedback
The toast service SHALL display success, warning, error or informational feedback with an approved duration and optional action.

#### Scenario: Observable contract
- **WHEN** a screen requests user feedback
- **THEN** a dismissible toast communicates the requested message and variant for the configured duration
