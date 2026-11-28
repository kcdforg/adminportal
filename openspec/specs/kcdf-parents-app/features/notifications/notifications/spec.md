# Notifications Specification

## Purpose
Defines loading, retry, error and read-state behavior for member notifications.

## Requirements

### Requirement: UI-MEM-NOT-001 — Load member notifications
The notifications screen SHALL load the signed-in member notifications and show loading and empty states.

#### Scenario: Observed behavior
- **WHEN** the screen opens or the user retries
- **THEN** notifications are shown, or the current loading, empty or error state is visible

### Requirement: UI-MEM-NOT-002 — Mark notification read
The notifications screen SHALL mark an unread notification as read without reloading the list.

#### Scenario: Observed behavior
- **WHEN** the member selects the mark-read action for a notification
- **THEN** the matching item is updated with the returned read state
