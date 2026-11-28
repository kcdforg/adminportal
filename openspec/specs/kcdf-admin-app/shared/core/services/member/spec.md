# Member Specification

## Purpose
Defines the externally observable request and response contract of the admin `member` service.

## Requirements

### Requirement: ADM-CORE-SVC-MBR-001 — Manage member profiles
The member service SHALL list, retrieve, create and update member profiles.

#### Scenario: Service operation
- **WHEN** an authorized screen performs a member-profile operation
- **THEN** the matching member endpoint is called and its response is returned

### Requirement: ADM-CORE-SVC-MBR-002 — Manage member logins
The member service SHALL create, update and delete login access for a selected member.

#### Scenario: Service operation
- **WHEN** an authorized user changes member login access
- **THEN** the member-login endpoint receives the selected member and login values
