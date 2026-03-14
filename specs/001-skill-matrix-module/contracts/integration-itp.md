# Skill Matrix ↔ In Time Pro (ITP) Integration Contract

**Feature**: Skill Matrix Module  
**Branch**: 001-skill-matrix-module  
**Date**: 2025-03-13

High-level contract for how the Skill Matrix module consumes data from ITP and how other ITP modules consume skill data. Concrete APIs are owned by ITP; this document states requirements and suggested patterns.

---

## 1. Data Skill Matrix Consumes from ITP

| Data | Purpose | Contract requirement |
|------|---------|----------------------|
| Employee identity | Link EmployeeSkill and Certification to a person | Skill Matrix MUST receive a stable `employee_id` (or equivalent) for the current user and for any employee in scope. |
| Manager relationship | Manager validation, team reports | Skill Matrix MUST be able to resolve an employee’s manager (e.g. `manager_id` or API like `GET /employees/{id}/manager`). |
| Org structure | Reports by team/org unit | Skill Matrix MUST be able to filter by org unit or team (e.g. `org_unit_id`, `team_id`) for gap analysis and heatmap. |
| User/role | Authorization | Skill Matrix MUST use ITP’s auth to know current user and role (Employee, Manager, HR/Admin, Leadership) to enforce role-based access. |

**Implementation options**: Shared database (Skill Matrix uses same DB, references employee/org tables by FK); or ITP exposes REST/graph APIs that Skill Matrix calls. No local copy of employee or org attributes beyond IDs unless needed for display (then fetch on demand or cache per ITP policy).

---

## 2. Data Skill Matrix Exposes to ITP Modules

| Consumer | Data needed | Suggested contract |
|----------|-------------|---------------------|
| Employee Profile | Employee’s skills and levels for display on profile | `GET /api/skill-matrix/employees/{employeeId}/skills` (or equivalent). Response: list of skills with level and validation status. |
| Project Allocation | Match projects to skills; find employees by skill | `GET /api/skill-matrix/employees?skill_id=&level=&min_level=` (search) and/or `GET /employees/{id}/skills`. Filter by skill and optional level. |
| Performance Review | Use skill and validation in review context | Read-only access to employee’s skills and validation history (same as profile endpoint or dedicated read API). |
| Learning & Development | Skill gaps, recommended learning | `GET /api/skill-matrix/reports/skill-gaps` and `GET /employees/{id}/skills` to identify gaps and current levels. |

All consumers use ITP auth; Skill Matrix enforces role so that only authorized callers (e.g. same employee, their manager, HR) can read sensitive skill data.

---

## 3. Events (optional)

If ITP uses an event bus, Skill Matrix MAY publish events such as:

- `skill_matrix.skill.added` (employee_id, skill_id, level)
- `skill_matrix.skill.validated` (employee_id, skill_id, validated_by_id, validation_method)
- `skill_matrix.certification.approved` (employee_id, certification_id, skill_id)

Payload and transport (e.g. Kafka, RabbitMQ, internal queue) to be aligned with ITP standards.

---

## 4. Ownership and versioning

- **Skill Matrix API**: Versioned under `/api/skill-matrix/` (e.g. `/v1/...`). Breaking changes require a new version and migration plan.
- **ITP-provided APIs**: Owned by ITP; Skill Matrix depends on documented, stable endpoints or DB schema for employee/org and auth.
