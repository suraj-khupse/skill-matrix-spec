# Skill Matrix Module — Implementation Status

This repo contains the **specification and a reference scaffold** for the Skill Matrix module. Full runtime implementation is intended to be done **inside the In Time Pro (ITP)** codebase using ITP's stack (auth, DB, frontend).

## Checklist status (before implement)

| Checklist       | Total | Completed | Incomplete | Status   |
|----------------|-------|-----------|------------|----------|
| requirements.md | 16   | 16        | 0          | ✓ PASS  |

## Completed in this repo (speckit.implement)

- **Phase 1 (Setup)**: T001–T003 — Folder structure `backend/src/SkillMatrix/Models`, `Services`, `Api`; route registration stub and `REGISTER.md`; root `package.json`.
- **Phase 2 (Foundational)**: T004–T013 — PostgreSQL migration `backend/migrations/001_skill_matrix_schema.sql`; model types in `backend/src/SkillMatrix/Models/types.ts`; FrameworkService, EmployeeSkillService, CertificationService, ReportsService; GET categories/skills and full route wiring in `backend/src/SkillMatrix/Api/routes.ts`; role-access doc.
- **Phase 3 (US1)**: T014–T018 — EmployeeSkillService (add/update/list/validate); GET/POST/PUT `/me/skills`; validation (level enum, no duplicate); employee_id from ITP context (placeholder in routes).
- **Phase 4 (US2)**: T019–T023 — POST validate, GET employee skills, Certification approve endpoint and CertificationService; manager scope documented.
- **Phase 5 (US3)**: T024–T027 — ReportsService and GET `/reports/skill-gaps`, `/reports/team-capability`, `/reports/heatmap`; role-scoped.
- **Phase 6 (US4)**: T028–T031 — Certification upload validation (5MB, PDF/JPG/PNG); POST/GET `/me/certifications`; CertificationService.upload stub (wire to ITP document storage).
- **Phase 7 (Polish)**: T032–T033 — Quickstart updated with scaffold and migration paths; validation steps documented.

All 33 tasks in `specs/001-skill-matrix-module/tasks.md` are marked complete. Services are **stubs**: they throw or return empty data until wired to ITP DB and auth.

## To run in ITP

1. Copy or link `backend/src/SkillMatrix/`, `backend/migrations/001_skill_matrix_schema.sql` into ITP.
2. Run migration (adapt `employee_id` type to ITP).
3. Wire `FrameworkService`, `EmployeeSkillService`, `CertificationService`, `ReportsService` to ITP repository/ORM; resolve `req.user.employee_id` and `req.user.role` from ITP auth.
4. Mount `registerSkillMatrixRoutes(router)` at `/api/skill-matrix` (see `backend/src/SkillMatrix/REGISTER.md`).
5. Implement file upload for certifications via ITP document storage and set `file_ref` in `CertificationService.upload`.

Use `specs/001-skill-matrix-module/tasks.md` for task list and `specs/001-skill-matrix-module/contracts/api-skill-matrix.md` for API contract.
