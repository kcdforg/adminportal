# admin-notifications Specification

## Purpose
This document covers administrator-created notifications and the review of received notifications. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: ADM-NOT-001 Review notifications
The system SHALL satisfy this requirement: An administrator can review notifications available to them and manage their read state where supported.

Actor: Signed-in administrators with notification access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Read and unread notifications are distinguishable.
- **THEN** Opening or marking a notification as read updates its displayed state.
- **THEN** Empty and failed-load states are clear.

### Requirement: ADM-NOT-002 Send a direct notification
The system SHALL satisfy this requirement: An authorized administrator can send a notification to a permitted recipient.

Actor: Administrators with notification-send access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The recipient and message are validated before sending.
- **THEN** The sender receives confirmation only when the send action succeeds.
- **THEN** Failed delivery or request errors are reported clearly.

### Requirement: ADM-NOT-003 Broadcast a notification
The system SHALL satisfy this requirement: An authorized administrator can send a notification to an approved audience.

Actor: Administrators with broadcast permission.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The audience is displayed and confirmed before sending.
- **THEN** Users outside the selected audience do not receive the notification.
- **THEN** The sender can distinguish a successful broadcast from a failed or partial send.
