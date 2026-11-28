# Notification Specification

## Purpose
Defines the externally observable request and response contract of the admin `notification` service.

## Requirements

### Requirement: ADM-CORE-SVC-NOT-001 — List notifications
The notification service SHALL retrieve notification records using the supplied list filters.

#### Scenario: Service operation
- **WHEN** the notification screen requests records
- **THEN** the notification endpoint returns the matching list

### Requirement: ADM-CORE-SVC-NOT-002 — Send notifications
The notification service SHALL send direct or broadcast notifications using the supplied audience and content.

#### Scenario: Service operation
- **WHEN** an authorized user submits a direct or broadcast notification
- **THEN** the corresponding send/broadcast endpoint receives the complete payload
