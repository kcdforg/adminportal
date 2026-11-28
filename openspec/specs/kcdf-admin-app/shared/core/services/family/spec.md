# Family Specification

## Purpose
Defines the externally observable request and response contract of the admin `family` service.

## Requirements

### Requirement: ADM-CORE-SVC-FAM-001 — Manage families
The family service SHALL list, retrieve, create and update family records.

#### Scenario: Service operation
- **WHEN** an authorized screen performs a family operation
- **THEN** the matching family endpoint is called and its response is returned

### Requirement: ADM-CORE-SVC-FAM-002 — Manage family members
The family service SHALL retrieve, add, update and remove family members and SHALL retrieve family payment history.

#### Scenario: Service operation
- **WHEN** a screen performs a family-member or family-payment operation
- **THEN** the matching nested family resource is called with the supplied identifiers and values
