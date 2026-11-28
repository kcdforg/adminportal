# Payment Specification

## Purpose
Defines the externally observable request and response contract of the admin `payment` service.

## Requirements

### Requirement: ADM-CORE-SVC-PAY-001 — Manage payment records
The payment service SHALL list, retrieve and create payment records using supplied filters and values.

#### Scenario: Service operation
- **WHEN** an authorized screen performs a payment operation
- **THEN** the corresponding payment endpoint is called and its response is returned

### Requirement: ADM-CORE-SVC-PAY-002 — Record refunds
The payment service SHALL submit refund payment data without deriving or changing the supplied amount or reason.

#### Scenario: Service operation
- **WHEN** an authorized user records a refund
- **THEN** the refund endpoint receives the supplied payment details
