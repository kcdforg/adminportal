# member-authentication Specification

## Purpose
This document describes how a member signs in to and uses an authenticated member-portal session. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: MEM-AUTH-002 Member portal sign-in
The system SHALL satisfy this requirement: A member can sign in to the member portal using valid member credentials.

Actor: Members with an active member account.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Member credentials are handled by the member sign-in flow.
- **THEN** Invalid credentials do not grant access and produce a clear message.
- **THEN** A successful sign-in takes the member to an appropriate authenticated screen.
- **THEN** Member accounts cannot use administrator-only access through this flow.

### Requirement: MEM-AUTH-009 Maintain member session
The system SHALL satisfy this requirement: The portal maintains the member’s authenticated session according to the agreed session policy.

Actor: Signed-in members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The member can continue using protected screens while the session is valid.
- **THEN** A session that cannot be renewed does not leave protected information accessible.
- **THEN** The member receives clear feedback when the session expires or requires sign-in again.

### Requirement: MEM-AUTH-010 Sign out
The system SHALL satisfy this requirement: A member can sign out and end access to the authenticated portal session.

Actor: Signed-in members.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Signing out clears access to protected portal screens on the current client.
- **THEN** The member is taken to the sign-in screen or another agreed public screen.
- **THEN** Reopening a protected screen after sign-out requires authentication.
- **THEN** A failed server-side revocation, if applicable, is handled without retaining local access.
