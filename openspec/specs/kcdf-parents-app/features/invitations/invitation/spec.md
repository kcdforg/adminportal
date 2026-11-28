# Invitation Specification

## Purpose
Defines invitation lookup and acceptance behavior, including validation, expiry, error handling and member-session creation.

## Requirements

### Requirement: UI-MEM-INV-001 — Load invitation
The invitation screen SHALL load a nonempty invitation code and present the associated invitation details.

#### Scenario: Observed behavior
- **WHEN** the user opens an invitation URL with a valid code
- **THEN** the invitation details are displayed after loading

### Requirement: UI-MEM-INV-002 — Reject invalid invitation
The invitation screen SHALL report invalid, unavailable or expired invitation links without offering a successful acceptance state.

#### Scenario: Observed behavior
- **WHEN** the code is missing or invitation lookup fails
- **THEN** the screen displays the applicable error and cannot accept the invitation

### Requirement: UI-MEM-INV-003 — Accept invitation
The invitation screen SHALL validate names, email, mobile and password before submitting an invitation acceptance.

#### Scenario: Observed behavior
- **WHEN** the user submits complete, valid details
- **THEN** the system creates the member session and navigates to the member home screen
