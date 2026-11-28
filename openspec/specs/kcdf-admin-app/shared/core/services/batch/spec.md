# Batch Specification

## Purpose
Defines the externally observable request and response contract of the admin `batch` service.

## Requirements

### Requirement: ADM-CORE-SVC-BAT-001 — Manage batches
The batch service SHALL list, retrieve, create and update batches with supplied filters and values.

#### Scenario: Service operation
- **WHEN** an authorized screen performs a batch operation
- **THEN** the corresponding batch endpoint is called and its response is returned

### Requirement: ADM-CORE-SVC-BAT-002 — Manage batch members
The batch service SHALL list and add batch members for a selected batch.

#### Scenario: Service operation
- **WHEN** an authorized user views or adds a batch member
- **THEN** the matching batch-members endpoint receives the batch and member identifiers
