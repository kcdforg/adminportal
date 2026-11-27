# admin-authentication Specification

## Purpose
This document describes administrator sign-in and access to protected areas of the administration portal. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: ADM-AUTH-001 Admin portal sign-in
The system SHALL satisfy this requirement: An active administrator can sign in to the administration portal using valid administrator credentials. Member-only accounts cannot sign in through this flow.

Actor: Administrators with an active account.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Valid administrator credentials grant access to the administration portal.
- **THEN** Invalid credentials do not grant access and produce a clear message.
- **THEN** A member-only account is denied access to the administrator portal.

### Requirement: ADM-AUTH-007 Require sign-in for protected screens
The system SHALL satisfy this requirement: Users must be signed in before they can view protected administration screens.

Actor: Administration portal users.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** An unauthenticated user who opens a protected screen is directed to sign in.
- **THEN** After sign-in, the user can continue only to destinations allowed for their account.
- **THEN** Protected information is not displayed while signed out.

### Requirement: ADM-AUTH-008 Restrict screens by administrator role
The system SHALL satisfy this requirement: The portal limits role-restricted screens and actions to administrators with the required permission.

Actor: Signed-in administrators.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** A user without the required role cannot open a restricted screen or perform its protected action.
- **THEN** The portal explains that access is unavailable and provides a safe navigation path.
- **THEN** Server-side authorization remains authoritative even if a screen is hidden in the portal.
