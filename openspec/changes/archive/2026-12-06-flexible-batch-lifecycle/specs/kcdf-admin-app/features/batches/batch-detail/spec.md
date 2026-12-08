## ADDED Requirements

### Requirement: ADM-BAT-009 Start and complete batch
The batch detail screen SHALL display the batch's `schedule_type` (`Flexible` or `Fixed repeating`), SHALL render missing `start_date` or `end_date` as `—`, SHALL offer a **Start Batch** action when `status` is `upcoming` that invokes `POST /api/v1/batches/{id}/start`, SHALL offer a **Complete Batch** action when `status` is `active`, and SHALL keep manual **Add Class** available for both `upcoming` and `active` batches.

#### Scenario: Start an upcoming batch
- **WHEN** an elevated administrator views an `upcoming` batch and clicks **Start Batch**
- **THEN** `POST /api/v1/batches/{id}/start` is called, the batch badge updates to `active`, any blank `start_date` displays the stamped start date, and a confirmation toast is shown

#### Scenario: Complete an active batch
- **WHEN** an elevated administrator views an `active` batch and clicks **Complete Batch**
- **THEN** the batch status updates to `completed` and **Start Batch** / **Complete Batch** actions are hidden

#### Scenario: Add class while batch is upcoming
- **WHEN** an elevated administrator views the Classes tab of an `upcoming` batch
- **THEN** the **Add Class** button remains available to manually add a class session

#### Scenario: Start request fails
- **WHEN** `POST /api/v1/batches/{id}/start` returns an error
- **THEN** an error toast is shown and the displayed batch status remains unchanged
