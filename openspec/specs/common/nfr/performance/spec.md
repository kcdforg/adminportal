# Performance Specification

## Purpose
Define the behavior and observable acceptance scenarios for `common/nfr/performance/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: NFR-PRF-001 Bounded list responses
The system SHALL satisfy this requirement: List endpoints shall paginate and clamp page size (default 20, maximum 100).

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** `per_page=1000` returns at most 100 rows.
