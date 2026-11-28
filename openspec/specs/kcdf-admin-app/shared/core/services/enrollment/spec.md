# Enrollment Specification

## Purpose
Defines the externally observable request and response contract of the admin `enrollment` service.

## Requirements

### Requirement: ADM-CORE-SVC-ENR-001 — Manage enrollments
The enrollment service SHALL list, retrieve, create and cancel enrollments using supplied selection and request values.

#### Scenario: Service operation
- **WHEN** an authorized screen performs an enrollment operation
- **THEN** the corresponding enrollment endpoint is called and its response is returned
