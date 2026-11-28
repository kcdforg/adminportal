# Program Specification

## Purpose
Defines the externally observable request and response contract of the admin `program` service.

## Requirements

### Requirement: ADM-CORE-SVC-PRG-001 — Manage programs
The program service SHALL list, retrieve, create and update programs using supplied filters and values.

#### Scenario: Service operation
- **WHEN** an authorized screen performs a program operation
- **THEN** the corresponding program endpoint is called and its response is returned
