# Loading Overlay Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/shared/components/loading-overlay/spec.md` so changes remain traceable across the affected applications.
## Requirements

### Requirement: UI-ADM-SHR-LOD-001 Communicate loading state
The system SHALL the interface informs users when an operation is taking time to complete.

#### Scenario: Accepted behavior
- **WHEN** the shared element is used according to its contract
- **THEN** The loading state is visible and, where appropriate, announced to assistive technology.
- **THEN** The page does not present stale content as if it were the result of the pending request.
- **THEN** Repeated submissions are prevented when they could create duplicate actions.
- **THEN** The loading state ends when the operation succeeds or fails.
