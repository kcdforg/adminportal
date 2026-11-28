# App Routes Specification

## Purpose
Defines public invitation/login routes, protected tab routes and fallback navigation.

## Requirements

### Requirement: MEM-CORE-RTE-001 — Protect member application navigation
The member router SHALL allow public login and invitation routes, protect tab descendants, and redirect unknown routes to the home destination.

#### Scenario: Observed behavior
- **WHEN** a member or guest activates any configured route
- **THEN** public routes remain available, protected routes pass the member guard, and unknown routes resolve safely
