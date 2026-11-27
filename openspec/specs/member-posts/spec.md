# member-posts Specification

## Purpose
This document describes how members read announcements and other posts shared with their groups. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: MEM-POST-001 Browse group posts
The system SHALL satisfy this requirement: A member can browse posts available to their groups.

Actor: Members with access to a group.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** Posts are associated with the correct group and shown in a clear order.
- **THEN** Each post preview identifies its subject and relevant publication information.
- **THEN** Empty and loading states are clear.
- **THEN** Posts from inaccessible groups are not shown.

### Requirement: MEM-POST-002 Read a post
The system SHALL satisfy this requirement: A member can open a post and read its available content.

Actor: Members with access to the post’s group.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The detail view displays the full available post content and relevant metadata.
- **THEN** A post that is unavailable or removed is not shown as if it were current.
- **THEN** The member can return to the post list.
