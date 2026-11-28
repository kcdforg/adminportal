# Confirm Dialog Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/shared/components/confirm-dialog/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: UI-ADM-SHR-CON-001 Explain the action before confirmation
The system SHALL the dialog clearly tells the user what action they are being asked to confirm.

#### Scenario: Accepted behavior
- **WHEN** the shared element is used according to its contract
- **THEN** The dialog identifies the action and its relevant target.
- **THEN** Destructive or difficult-to-reverse actions are clearly distinguished.
- **THEN** The user can cancel without performing the action.
- **THEN** The action proceeds only after explicit confirmation.
