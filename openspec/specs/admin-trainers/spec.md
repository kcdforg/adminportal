# admin-trainers Specification

## Purpose
This document covers the administration of trainer profiles and trainer records. (Migrated from the working requirements; status: draft until approved.)

## Requirements

### Requirement: ADM-TRN-001 Browse and view trainers
The system SHALL satisfy this requirement: An authorized administrator can browse trainer records and open an individual trainer profile.

Actor: Administrators with trainer-view access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The list shows each trainer’s code, name, specialization when available, and current status.
- **THEN** The user can search trainers and filter the list by status.
- **THEN** The list supports pagination and shows a clear empty state when no trainers match.
- **THEN** Opening a trainer shows the profile, contact details, address when available, and trainer information.
- **THEN** A missing or inaccessible trainer is not presented as a valid empty profile.

### Requirement: ADM-TRN-002 Create a trainer
The system SHALL satisfy this requirement: An authorized administrator can create a trainer record with its associated profile information.

Actor: Administrators with trainer-management access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** First and last name are required.
- **THEN** Optional profile information includes date of birth, gender, mobile number, and email address.
- **THEN** Optional trainer information includes specialization, years of experience, join date, and biography.
- **THEN** Years of experience, when provided, must be a whole number from 0 through 60.
- **THEN** An address is optional; when any address details are entered, address line 1 and city are required.
- **THEN** The system prevents a profile from being registered as a trainer more than once.
- **THEN** A successful save confirms that the trainer was created and makes the record available in the list.
- **THEN** If any part of saving fails, the user sees a clear error and the system does not leave an unexplained partial trainer record.

### Requirement: ADM-TRN-003 Edit trainer information and status
The system SHALL satisfy this requirement: An authorized administrator can update an existing trainer’s permitted profile information, trainer information, address, and status.

Actor: Administrators with trainer-management access.

#### Scenario: Acceptance criteria
- **WHEN** the requirement is verified
- **THEN** The edit form is pre-populated with the current values.
- **THEN** The user can update profile and trainer details without creating a duplicate trainer.
- **THEN** Status is one of Active, Inactive, or On Leave.
- **THEN** Invalid values are rejected with clear feedback, and entered changes remain available for correction.
- **THEN** A successful update is confirmed and the refreshed values appear in the detail and list views.
- **THEN** A failed update is not shown as successful.
