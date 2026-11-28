# Currency Inr Specification

## Purpose
Defines consistent Indian rupee formatting in the admin portal.

## Requirements

### Requirement: ADM-CORE-PIP-CUR-001 — Format INR values
The currency pipe SHALL format numeric values as INR with at most two fraction digits and render missing values as an em dash.

#### Scenario: Observable contract
- **WHEN** a template supplies a numeric or missing value
- **THEN** the visible result is localized INR formatting or an em dash
