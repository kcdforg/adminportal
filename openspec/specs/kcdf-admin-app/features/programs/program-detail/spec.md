# Program Detail Specification

## Purpose
Define the behavior and observable acceptance scenarios for `kcdf-admin-app/features/programs/program-detail/spec.md` so changes remain traceable across the affected applications.

## Requirements

### Requirement: ADM-PRG-007 Menu label change
The system SHALL display the programs menu item and page heading as "Courses" in the admin portal navigation and program list screen.

#### Scenario: Menu and heading
- **WHEN** an admin views the navigation or programs list page
- **THEN** the menu item and heading display "Courses" instead of "Programs"

### Requirement: ADM-PRG-004 Course detail with batches
The system SHALL show a course detail page when an admin selects a course in the Courses list, containing the course summary and the list of that course's batches.

#### Scenario: Open course
- **WHEN** an admin clicks a course in the Courses list
- **THEN** the course detail page opens listing the course's batches with name, schedule, dates, trainer, enrolled count and status

#### Scenario: No batches
- **WHEN** the course has no batches
- **THEN** an empty state with a "Create batch" action is shown

### Requirement: ADM-PRG-005 Create batch from course
The system SHALL offer a "Create batch" action on the course detail page that opens the batch form with the course pre-selected and locked.

#### Scenario: Create batch
- **WHEN** the admin submits a valid batch form
- **THEN** the batch is created under that course and appears in the course's batch list

### Requirement: ADM-PRG-006 Open batch
The system SHALL open the batch detail page when a batch is selected in the course's batch list.

#### Scenario: Open batch
- **WHEN** an admin clicks a batch row
- **THEN** the batch detail page opens
