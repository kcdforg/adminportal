## Context

The source review found source-backed behavior outside existing screen specs. Core files are framework integration and data-access contracts, so specifying every internal method would create brittle documentation. The proposal therefore targets only externally observable behavior and independently reusable contracts.

## Goals / Non-Goals

**Goals:**
- Document every routed/owned screen not already represented.
- Document shared Angular/Ionic services, state, guards, interceptors, pipes, directives, routing and bootstrap where behavior is testable.
- Preserve the hierarchy approved in `organize-specs-by-app-structure`.

**Non-Goals:**
- No implementation or refactor of either frontend.
- No specification for implementation-only DTO fields or the unused `sample-content.ts` file unless it becomes runtime behavior.
- No claim that undocumented behavior is approved product policy; these specs are an observed baseline pending owner review.

## Decisions

### Add specs by behavioral owner

Screens own UI plus the business action initiated there. Shared core owns cross-screen behavior such as session lifecycle, HTTP envelope handling, route protection and global feedback. Existing component specs remain authoritative for visual controls.

### Use one spec per service file

The admin `ApiService` owns the common HTTP contract. Each domain service has its own independent spec because its operations are consumed by different screens and can evolve independently. The Ionic member app retains one `member-api` spec because it has one service file, and its `member-authentication` spec maps to the separate auth service.


### Record observed behavior, not desired refactoring

The requirements describe current source behavior (for example local token persistence, logout clearing in the tabs flow, and refresh behavior). Each spec identifies its source service file in the capability purpose. They do not silently approve security improvements or architectural changes. Any desired change must be proposed separately.

### Screen-to-shared references

During apply, add short “Dependencies” references to affected screen specs for reusable components/core. The shared requirement remains defined once; screen specs describe only contextual choices.

## Risks / Trade-offs

- [Observed implementation can be accidental] → Mark the migrated behavior as a draft baseline and require owner review before using it to justify a product decision.
- [API-service spec can become too broad] → Keep endpoint coverage in scenarios and split only when a domain gains distinct observable semantics.
- [Missing future page/component contracts] → Add an automated inventory comparison in validation tasks so source additions without specs fail review.
- [Duplication between workflow, screen and core] → Workflows own the end-to-end journey, screens own interaction, core owns reusable mechanics; link by requirement ID/path rather than copy.

## Migration Plan

1. Add the proposed screen and shared/core delta specs.
2. Validate every delta with OpenSpec strict validation.
3. Review source/spec mapping and add dependencies to the relevant existing screen specs.
4. Sync or archive the change so new paths become current specs.
5. Add an inventory report comparing routed pages and core/shared behavior-bearing files to spec coverage.

Rollback consists of not syncing/archiving the change; no code or runtime files are modified.

## Open Questions

None materially affect the documentation inventory. Policy decisions such as secure token storage, refresh concurrency, supported routes and notification delivery are intentionally deferred to their domain/security changes rather than inferred here.
