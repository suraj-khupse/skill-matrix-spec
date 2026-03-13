# Design: Skill Matrix Module

**Feature**: Skill Matrix Module  
**Branch**: main  
**Date**: 2025-03-12

This document is the design entry point for the Skill Matrix module. It summarizes intent, key decisions, and pointers to detailed artifacts.

---

## 1. Design intent

- **What**: A module within In Time Pro (ITP) that lets employees capture and maintain skills, managers validate them, and HR/Leadership view reports (skill gaps, team capability, heatmap).
- **Why**: Constitution and spec require structured skill data (Category → SubCategory → Skill), multi-source validation, role-based access, ITP integration, and measurable outcomes.
- **How**: Same stack as ITP (backend + frontend); relational store for framework and employee-skill data; REST API and contracts for ITP consumers.

---

## 2. Design artifacts

| Artifact | Purpose |
|----------|----------|
| [data-model.md](./data-model.md) | Entities (Category, SubCategory, Skill, EmployeeSkill, Certification), relationships, validation rules, state |
| [contracts/api-skill-matrix.md](./contracts/api-skill-matrix.md) | REST API: framework, my/employee skills, certifications, validation, reports |
| [contracts/integration-itp.md](./contracts/integration-itp.md) | What Skill Matrix consumes from ITP and exposes to Profile, Project Allocation, Performance Review, L&D |
| [research.md](./research.md) | Technology and pattern decisions (stack, storage, testing, scale, integration, RBAC) |
| [plan.md](./plan.md) | Implementation plan, technical context, constitution check, project structure |
| [quickstart.md](./quickstart.md) | How to run and validate the module in dev |

---

## 3. Key design decisions

### 3.1 Skill hierarchy (Constitution Principle I)

- **Decision**: Single organization-wide framework: **Category → SubCategory → Skill → Definition**.
- **Levels**: Beginner, Intermediate, Advanced, Expert (enum; consistent everywhere).
- **Ownership**: Only HR/Admin can create/update/delete framework; others read-only for selection.

### 3.2 Validation (Constitution Principle II)

- **Decision**: Every employee skill has a **validation method** (SelfAssessment, ManagerValidation, PeerValidation, SystemGenerated) and, when validated by someone else, **validator identity** and **timestamp**.
- **Evidence**: Certifications (upload + optional link to skill); manager approval; optional project tagging and assessments (per spec).

### 3.3 Roles and access (Constitution Principle III)

- **Employee**: Add/update own skills; upload certifications; view own data.
- **Manager**: Validate direct reports’ skills; approve certifications; view team capability.
- **HR/Admin**: Edit framework; full reporting; same as Leadership for read.
- **Leadership**: Reporting and dashboards; no framework edit unless also HR/Admin.

Enforcement at API and (where applicable) UI; identity and roles from ITP.

### 3.4 Integration (Constitution Principle IV)

- **Consume**: Employee identity, manager, org structure from ITP (by ID or ITP API). No local copy of employee/org beyond FKs.
- **Expose**: REST API for Employee Profile, Project Allocation, Performance Review, L&D (see [contracts/integration-itp.md](./contracts/integration-itp.md)).

### 3.5 Technology and scale (research.md)

- **Stack**: Align with ITP (e.g. .NET or Node backend; React/Blazor frontend).
- **Storage**: Relational DB, same as ITP; dedicated schema/tables for skill matrix.
- **Testing**: Unit, integration, contract tests; tooling per ITP.
- **Scale**: 1k+ employees, 500+ skills, 50+ concurrent users; API p95 &lt; 500 ms read, reports &lt; 3 s.

---

## 4. Data model at a glance

```
Category 1 ──* SubCategory 1 ──* Skill
                                      │
Employee (ITP) 1 ──* EmployeeSkill *── 1 Skill
                │
                └──* Certification *──? Skill
```

- **Category, SubCategory, Skill**: Framework (HR/Admin managed).
- **EmployeeSkill**: Employee–skill with level, validation_method, validated_by_id, validated_at.
- **Certification**: Employee upload; optional skill link; approval_status (Pending | Approved | Rejected).

Employee is external (ITP); only `employee_id` stored.

---

## 5. API surface at a glance

- **Framework**: `GET /categories`, `GET /categories/{id}`, `GET /skills`; CRUD for HR/Admin.
- **My skills**: `GET /me/skills`, `POST /me/skills`, `PUT /me/skills/{id}`.
- **Employee skills** (manager/HR): `GET /employees/{id}/skills`, `POST .../validate`.
- **Certifications**: `POST /me/certifications`, `GET /me/certifications`, `POST /certifications/{id}/approve`.
- **Reports**: `GET /reports/skill-gaps`, `GET /reports/team-capability`, `GET /reports/heatmap`.

All under `/api/skill-matrix/...` (or ITP-configured prefix). Auth and roles from ITP.

---

## 6. Compliance

- **Constitution**: All five principles and Integration & Data Constraints are reflected in this design (see plan.md Constitution Check and data-model/contracts).
- **Spec**: User stories (P1–P4), FR-001–FR-008, and success criteria are addressed by the model, API, and integration contracts.

For implementation steps, use [plan.md](./plan.md) and the **Create Tasks** handoff (`/speckit.tasks`) to generate [tasks.md](./tasks.md).
