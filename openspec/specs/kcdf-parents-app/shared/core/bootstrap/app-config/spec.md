# App Config Specification

## Purpose
Defines Ionic and Angular bootstrap behavior for the member application.

## Requirements

### Requirement: MEM-CORE-BST-001 — Initialize member application providers
The member application SHALL start with Ionic route reuse, Ionic providers, authenticated HTTP interception and preloaded lazy routes.

#### Scenario: Observed behavior
- **WHEN** the member application starts
- **THEN** the root application, routing strategy and HTTP pipeline are ready before navigation
