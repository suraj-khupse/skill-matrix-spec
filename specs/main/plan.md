# Implementation Plan: Skill Matrix Module

**Branch**: `main` | **Date**: 2025-03-12 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/main/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implement a Skill Matrix module within In Time Pro (ITP) that allows employees to capture and update skills (Category → SubCategory → Skill with standardized levels), managers to validate and approve certifications, and HR/Leadership to view skill gap analysis, team capability dashboards, and organization heatmaps. The module integrates with ITP’s Employee Profile, Project Allocation, Performance Review, and L&D systems. Technical approach: module as part of ITP (backend API + UI); skill framework and employee-skill data stored in relational store; contracts defined for ITP integrations.

## Technical Context

**Language/Version**: Align with ITP (e.g. C# / .NET 8 or Node 20 LTS — see research.md)  
**Primary Dependencies**: ITP backend framework + ORM; ITP frontend framework (e.g. React, Blazor)  
**Storage**: Relational DB, same as ITP; dedicated schema/tables for skill matrix entities  
**Testing**: Unit + integration + contract tests; tooling per ITP (e.g. xUnit/Jest)  
**Target Platform**: Web (browser + server); same as ITP  
**Project Type**: web-service (module within existing ITP web application)  
**Performance Goals**: API p95 &lt; 500 ms read, &lt; 1 s write; reports &lt; 3 s (research.md)  
**Constraints**: MUST NOT duplicate employee/org data; MUST enforce role-based access; MUST record validation source and validator.  
**Scale/Scope**: 1k+ employees, 500+ skills, 50+ concurrent users; pagination and filtering (research.md)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Status |
|-----------|------|--------|
| I. Structured Skill Hierarchy | Skill model uses Category → SubCategory → Skill → Definition; levels Beginner–Expert | ✅ Plan aligns |
| II. Multi-Source Validation | Design supports Self / Manager / Peer / System; record validator and method | ✅ Plan aligns |
| III. Role-Based Access | Design scopes Employee / Manager / HR–Admin / Leadership capabilities | ✅ Plan aligns |
| IV. Integration with ITP | Contracts for Employee Profile, Project Allocation, Performance Review, L&D | ✅ Plan aligns |
| V. Measurable Outcomes | Spec success criteria (coverage, staffing time, gaps, visibility) reflected in design | ✅ Plan aligns |
| Integration & Data Constraints | No duplication of identity/org; framework ownership and privacy respected | ✅ Plan aligns |

**Post–Phase 1 re-check** (after data-model.md and contracts/): Data model uses Category → SubCategory → Skill and levels; EmployeeSkill records validation_method and validated_by_id. Contracts enforce role-based access and define ITP integration. No violations.

## Project Structure

### Documentation (this feature)

```text
specs/main/
├── plan.md              # This file (/speckit.plan command output)
├── design.md            # Design entry point (summary + links to data-model, contracts, research)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── models/          # Category, SubCategory, Skill, EmployeeSkill, Certification
│   ├── services/        # SkillMatrixService, ValidationService, ReportingService
│   └── api/             # REST endpoints for skills, validation, reports
└── tests/
    ├── contract/
    ├── integration/
    └── unit/

frontend/
├── src/
│   ├── components/      # Skill picker, level selector, validation UI, dashboards
│   ├── pages/           # My skills, Team skills, Reports, Admin (framework)
│   └── services/        # API client for skill matrix
└── tests/
```

**Structure Decision**: Skill Matrix is a module within ITP. Use backend + frontend layout aligned with ITP (paths may vary per ITP repo). Backend: models, services, REST API. Frontend: components, pages, API client. Exact paths follow ITP once stack is documented (research.md).

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
