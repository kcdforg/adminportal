# Trainer Specification

## Purpose
Defines the externally observable request and response contract of the admin `trainer` service.

## Requirements

### Requirement: ADM-CORE-SVC-TRN-001 — Manage trainers
The trainer service SHALL list, retrieve, create and update trainer records.

#### Scenario: Service operation
- **WHEN** an authorized screen performs a trainer operation
- **THEN** the corresponding trainer endpoint is called and its response is returned
