## ADDED Requirements

### Requirement: NFR-REL-004 Notification delivery semantics
The system SHALL satisfy this requirement: The delivery channels, failure handling and retry rules for `in_app`, `push` and `email` notifications shall be defined.

Rationale: Types exist in code and schema but no push/e-mail delivery integration was found.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** **Requires business decision** on channels and retries.
