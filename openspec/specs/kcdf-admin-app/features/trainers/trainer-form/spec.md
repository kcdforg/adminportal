# Trainer Form Specification

## Purpose
Defines the user-visible behavior of the admin trainer create and edit dialog, including validation and save feedback.

## Requirements

### Requirement: UI-ADM-TRN-FRM-001 — Create or update a trainer
The trainer form SHALL create a new trainer or update the selected trainer using the values entered by an authorized user.

#### Scenario: Successful save
- **WHEN** an authorized user saves valid trainer details
- **THEN** the system saves the profile and trainer data, confirms success, and closes the dialog

### Requirement: UI-ADM-TRN-FRM-002 — Validate trainer details
The trainer form SHALL prevent submission when required identity fields are invalid or an address is incomplete.

#### Scenario: Validation failure
- **WHEN** the user submits incomplete identity data or supplies address fields without line 1 and city
- **THEN** the affected fields are identified and no save request is sent

### Requirement: UI-ADM-TRN-FRM-003 — Report trainer save failure
The trainer form SHALL preserve the entered values and show an actionable failure message when saving fails.

#### Scenario: Failed save
- **WHEN** the server rejects or cannot complete a trainer save
- **THEN** the form remains available, saving ends, and the user sees the available error message
