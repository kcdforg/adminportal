# App Config Specification

## Purpose
Defines required application providers and startup behavior for the Angular admin portal.

## Requirements

### Requirement: ADM-CORE-BST-001 — Configure admin application runtime
The admin application SHALL start with zoneless change detection, router configuration, and HTTP clients using the approved request interceptors.

#### Scenario: Observable contract
- **WHEN** the application starts
- **THEN** routing, change detection, and HTTP interception are available before the first screen renders
