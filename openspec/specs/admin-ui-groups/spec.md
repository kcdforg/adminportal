# admin-ui-groups Specification

## Purpose
Screen and component behavior for groups in the admin portal. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: UI-ADM-015-01 Back: Screen structure
The system SHALL satisfy this requirement: The back screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Back).

### Requirement: UI-ADM-015-02 Back: Input controls
The system SHALL satisfy this requirement: The back screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: Member Moderator Admin Owner (select); groupName (input); displayName (input); categoryId (select); visibility (select); description (textarea); status (select); memberCandidateSearch (input); newMemberId (select); newMemberRole (select); title (input); content (textarea); options (textarea); allowMultiple (input); allowVoteChange (input); showResults (input); closesAt (input); startAt (input); endAt (input); location (input); capacity (input).

### Requirement: UI-ADM-015-03 Back: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Back; Edit group details; Members (); Posts; Events; Polls; Add member; Add post; Add event; Add poll; Ban member; Remove member; Edit; Archive; Close; Cancel; Save details; Search.

### Requirement: UI-ADM-015-04 Back: Navigation
The system SHALL satisfy this requirement: The user can navigate to related screens from this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The user can navigate to the relevant area (/groups).

### Requirement: UI-ADM-015-05 Back: Conditional UI states
The system SHALL satisfy this requirement: The back screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; explains when data cannot be loaded or an action fails; explains when there is no content to display; indicates when an action is unavailable; provides a clear way to move to related screens.

### Requirement: UI-ADM-016-01 Group Form Dialog: Screen structure
The system SHALL satisfy this requirement: The group form dialog screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading.

### Requirement: UI-ADM-016-02 Group Form Dialog: Input controls
The system SHALL satisfy this requirement: The group form dialog screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: group_name (input); display_name (input); description (textarea); category_id (select).

### Requirement: UI-ADM-016-03 Group Form Dialog: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Cancel.

### Requirement: UI-ADM-016-04 Group Form Dialog: Conditional UI states
The system SHALL satisfy this requirement: The group form dialog screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen explains when data cannot be loaded or an action fails; indicates when an action is unavailable.

### Requirement: UI-ADM-017-01 Groups: Screen structure
The system SHALL satisfy this requirement: The groups screen presents the task with a clear identifying heading.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen displays its main content with a clear heading (Groups; Group categories).

### Requirement: UI-ADM-017-02 Groups: Input controls
The system SHALL satisfy this requirement: The groups screen provides clearly labeled controls appropriate to the task.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen provides controls for the information needed to complete the task: Category name (input); Description (input); Edit category name (input); Edit category description (input).

### Requirement: UI-ADM-017-03 Groups: User actions
The system SHALL satisfy this requirement: The user can complete the actions available on this screen.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen clearly offers the available actions: Manage Categories; Create Group; Save; Cancel; Edit.

### Requirement: UI-ADM-017-04 Groups: Conditional UI states
The system SHALL satisfy this requirement: The groups screen communicates loading, empty, error, and unavailable states when they apply.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The screen shows progress while data is loading; explains when data cannot be loaded or an action fails; explains when there is no content to display; indicates when an action is unavailable; supports navigating between pages of results; provides a clear way to move to related screens.
