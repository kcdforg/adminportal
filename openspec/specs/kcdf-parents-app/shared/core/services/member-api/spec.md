# Member Api Specification

## Purpose
Defines the member application API service contract, including envelopes, aggregation and supported domain operations.

## Requirements

### Requirement: MEM-CORE-API-001 — Unwrap successful API responses
The member API service SHALL return the payload for successful envelopes and reject unsuccessful or malformed list responses.

#### Scenario: API contract
- **WHEN** an API request completes
- **THEN** typed payload data is returned, or the caller receives an actionable failure

### Requirement: MEM-CORE-API-002 — Aggregate member posts
The member API service SHALL load posts from accessible active groups, associate each post with its group and return posts newest first.

#### Scenario: API contract
- **WHEN** member posts are requested and active groups exist
- **THEN** the combined posts include group identity and are ordered by creation time descending

### Requirement: MEM-CORE-API-003 — Expose member domain operations
The member API service SHALL provide profile, family, group, group content, event, poll, course, batch, notification and invitation operations used by member screens.

#### Scenario: API contract
- **WHEN** a member screen invokes a supported domain operation
- **THEN** the matching API endpoint is called with the supplied identifiers and valid payload
