# nfr-performance Specification

## Purpose
Shared performance non-functional requirements (observed baseline). (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: NFR-PRF-001 Bounded list responses
The system SHALL satisfy this requirement: List endpoints shall paginate and clamp page size (default 20, maximum 100).

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** `per_page=1000` returns at most 100 rows.
