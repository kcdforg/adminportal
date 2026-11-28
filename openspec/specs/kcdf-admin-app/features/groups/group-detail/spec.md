# Group Detail Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/features/groups/group-detail/spec.md` so changes remain traceable across the affected applications.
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
