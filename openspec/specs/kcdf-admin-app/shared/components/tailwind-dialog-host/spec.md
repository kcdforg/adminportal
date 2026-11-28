# Tailwind Dialog Host Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/shared/components/tailwind-dialog-host/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: UI-ADM-SHR-DHO-001 Display dialogs consistently
The system SHALL dialogs opened by the administration portal are displayed in a consistent, accessible layer above the current screen.

#### Scenario: Accepted behavior
- **WHEN** the shared element is used according to its contract
- **THEN** The dialog content and controls remain visible and usable on supported screen sizes.
- **THEN** The dialog is announced and operable with a keyboard.
- **THEN** Closing a dialog restores the user to the underlying task without unintended changes.
