# Quickstart: Skill Matrix Module

**Feature**: Skill Matrix Module  
**Branch**: 001-skill-matrix-module  
**Date**: 2025-03-13

Short guide to run and validate the Skill Matrix module in a development environment. Assumes the module is implemented within the ITP repository and uses the same run/debug flow as ITP.

---

## Prerequisites

- Same as ITP (e.g. .NET SDK or Node.js, DB client, IDE).
- Access to ITP dev environment (DB, auth, and any config).
- Feature spec: `specs/001-skill-matrix-module/spec.md`  
- Data model: `specs/001-skill-matrix-module/data-model.md`  
- API contract: `specs/001-skill-matrix-module/contracts/api-skill-matrix.md`  
- Product plan: `plans/skill-management-plan.md`

---

## 1. Environment

- Clone or open the ITP repository (Skill Matrix is a module inside it).
- Configure environment per ITP (e.g. `.env` or appsettings for DB connection, auth authority).
- Ensure the database has the Skill Matrix schema/tables (run migrations if present).

---

## 2. Database

- Apply migrations that create: Category, SubCategory, Skill, EmployeeSkill, Certification (and any history tables).
  - **Reference schema**: `migrations/001_skill_matrix_schema.sql` in this repo (PostgreSQL); adapt to ITP DB and employee_id type.
- Seed at least one Category → SubCategory → Skill chain for testing (e.g. Development → Frontend → React).
- Ensure FK to ITP employee table (or stub) so that `employee_id` resolves.

---

## 3. Run the application

- Start ITP as usual (e.g. `dotnet run` or `npm run dev`). Skill Matrix endpoints are available under the ITP base URL (e.g. `/api/skill-matrix/...`).
- Or start only the backend for API-level checks; then start frontend for UI.

---

## 4. Quick validation

**Using API (e.g. curl or Postman)**:

1. **Auth**: Obtain a valid ITP token or use a session cookie for a test user (Employee role).
2. **Framework**: `GET /api/skill-matrix/categories` — expect 200 and list of categories (or empty if not seeded).
3. **My skills**: `GET /api/skill-matrix/me/skills` — expect 200 and list (or empty).
4. **Add skill**: `POST /api/skill-matrix/me/skills` with body `{ "skill_id": "<id>", "level": "Intermediate", "validation_method": "SelfAssessment" }` — expect 201.
5. **Reports** (as Manager or HR): `GET /api/skill-matrix/reports/skill-gaps` — expect 200 and structure per contract.

**Using UI** (if implemented):

1. Log in as Employee → open “My skills” → add a skill from the framework, set level, save.
2. Log in as Manager → open team skills → validate an employee’s skill.
3. Log in as HR/Admin → open Skill Gap Analysis or Heatmap and confirm data or empty state.

---

## 5. Tests

- **Unit**: Run service/domain tests (e.g. `dotnet test` or `npm test`).
- **Integration**: Run API + DB tests against a test database.
- **Contract**: Run contract tests (e.g. against live or stub API) to verify request/response shape and status codes per `specs/001-skill-matrix-module/contracts/api-skill-matrix.md`.

---

## 6. Where to look in the repo

- **Reference scaffold (this repo)**: `backend/src/SkillMatrix/Models/`, `backend/src/SkillMatrix/Services/`, `backend/src/SkillMatrix/Api/` — TypeScript types, service stubs, route registration. Wire to ITP DB and auth to run. **Migrations**: `backend/migrations/001_skill_matrix_schema.sql`.
- **Backend (when in ITP)**: Models (Category, SubCategory, Skill, EmployeeSkill, Certification), services (skill CRUD, validation, reports), API under `/api/skill-matrix`.
- **Frontend**: Pages/components for “My skills”, “Team skills”, “Reports”, and (if present) admin framework editing.
- **Contracts**: `specs/001-skill-matrix-module/contracts/api-skill-matrix.md`, `specs/001-skill-matrix-module/contracts/integration-itp.md`.

---

## Troubleshooting

- **401/403**: Check ITP auth; ensure test user has correct role (Employee/Manager/HR/Admin).
- **404 on categories/skills**: Seed the framework or run seed script.
- **FK errors on employee_id**: Ensure ITP employee (or stub) exists for the authenticated user and any referenced employee.
