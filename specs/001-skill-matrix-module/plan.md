# Implementation Plan: Skill Matrix Module

**Branch**: `001-skill-matrix-module` | **Date**: 2025-03-13 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `specs/001-skill-matrix-module/spec.md`  
**Product plan**: [plans/skill-management-plan.md](../../plans/skill-management-plan.md)

## Summary

The Skill Matrix module adds centralized skill tracking to In Time Pro (ITP). Employees add and update skills from an organization-wide framework (Category → SubCategory → Skill), set proficiency (Beginner–Expert), and upload certifications. Managers validate skills and certifications; HR/Admin manage the framework; Leadership and managers consume reports (gap analysis, team capability, heatmap, project matching). The module integrates with ITP for identity and org data and exposes REST APIs and UI flows per the feature spec. Technical approach: implement as a module within the existing ITP stack; align language, storage, and testing with ITP choices (see research.md).

## Technical Context

**Language/Version**: NEEDS CLARIFICATION — align with ITP (e.g. .NET, Node.js, or primary ITP backend language).  
**Primary Dependencies**: NEEDS CLARIFICATION — same as ITP (e.g. web framework, ORM, auth middleware).  
**Storage**: NEEDS CLARIFICATION — same as ITP (e.g. SQL Server, PostgreSQL); Skill Matrix adds tables for Category, SubCategory, Skill, EmployeeSkill, Certification.  
**Testing**: NEEDS CLARIFICATION — align with ITP (e.g. xUnit, Jest, pytest); contract and integration tests for Skill Matrix APIs.  
**Target Platform**: Same as ITP (e.g. web app, cloud or on-prem).  
**Project Type**: Module within existing web application (ITP).  
**Performance Goals**: Same as ITP; skill list and report endpoints should respond within ITP’s typical latency budget.  
**Constraints**: No duplication of employee/org data; auth and authz delegated to ITP.  
**Scale/Scope**: Organization-wide employees and teams; skill framework in hundreds to low thousands of skills.

*Resolution*: Phase 0 research resolves NEEDS CLARIFICATION by documenting “align with ITP technology choices” and integration patterns (see research.md).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Requirement | Status |
|-----------|-------------|--------|
| **I. Structured Skill Hierarchy** | Category → SubCategory → Skill → Definition; four proficiency levels (Beginner–Expert) | ✅ Spec and plan enforce hierarchy and levels |
| **II. Multi-Source Validation** | At least one of self/manager/peer/system per skill; record who validated and by which method | ✅ Data model and API support validation_method, validated_by_id, validated_at |
| **III. Role-Based Access** | Employee / Manager / HR Admin / Leadership scoped capabilities | ✅ Spec and API contract define role per endpoint |
| **IV. Integration with ITP** | No duplicate employee/org; integrate with Employee Profile, Project Allocation, Performance, L&D | ✅ Plan and contracts reference ITP; only employee_id stored |
| **V. Measurable Outcomes** | Gap analysis, team capability, heatmap, project matching; success criteria in spec | ✅ Reporting section and success criteria in spec |
| **Non-Negotiables** | Manager approval explicit; certifications require document; no duplicate employee-skill; 5MB/PDF,JPG,PNG; taxonomy-only skills | ✅ Data model and FRs enforce these |

**Result**: No violations. Plan aligns with constitution.

## Project Structure

### Documentation (this feature)

```text
specs/001-skill-matrix-module/
├── plan.md              # This file
├── research.md          # Phase 0 — technology and integration decisions
├── data-model.md        # Phase 1 — entities and validation rules
├── quickstart.md        # Phase 1 — run and validate
├── contracts/           # Phase 1 — API and integration contracts
│   ├── api-skill-matrix.md
│   └── integration-itp.md
├── spec.md
├── spec-kit.yaml
├── checklists/
│   └── requirements.md
└── tasks.md             # Phase 2 — /speckit.tasks (not created by plan)
```

**Product/system plan**: `plans/skill-management-plan.md` (module overview, problem, solution, skill structure, proficiency, features, roles, workflow, data model, reporting, integration, notifications).

### Source Code (repository root)

Implementation is a **module within the existing ITP application**. Structure follows ITP conventions; typical pattern:

```text
# Example: ITP repo with Skill Matrix module
src/
├── SkillMatrix/           # or under existing feature/module layout
│   ├── Models/
│   ├── Services/
│   └── Api/               # Controllers or route handlers
└── ...

tests/
├── SkillMatrix/
│   ├── Contract/
│   └── Integration/
└── ...
```

**Structure Decision**: Skill Matrix is integrated into ITP as a feature module. No separate backend/frontend repos unless ITP itself is split; use ITP’s existing backend and frontend layout. Data model and API contracts in this spec folder define the module boundary; implementation lives under ITP source tree per ITP conventions.

## Complexity Tracking

No constitution violations; nothing to justify here.
