# Tooltip Specification

## Purpose
Defines accessible tooltip behavior for admin controls.

## Requirements

### Requirement: ADM-CORE-DIR-TIP-001 — Expose accessible tooltip text
The tooltip directive SHALL display its text on hover or keyboard focus and associate it with the host using an accessible description.

#### Scenario: Observable contract
- **WHEN** an interactive host with tooltip text is hovered or focused
- **THEN** the tooltip becomes visible and its description remains available to assistive technology
