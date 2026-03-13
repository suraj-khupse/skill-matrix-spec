# Skill Matrix Module — Implementation Status

This repo contains the **specification and a reference scaffold** for the Skill Matrix module. Full runtime implementation is intended to be done **inside the In Time Pro (ITP)** codebase using ITP's stack (auth, DB, frontend).

## Completed (this repo)

- **Phase 1 (Setup)**: T001–T003 — Directory structure, backend init (Node/TypeScript reference), lint/format config.
- **Phase 2 (Foundational)**: T004–T017 — Migration placeholder, model types (Category, SubCategory, Skill, EmployeeSkill, Certification), API router placeholder, error handling, config, framework CRUD contract, admin page placeholder.

## To implement (in ITP or here)

- **Phase 3 (US1)**: T018–T026 — Employee add/update own skills (service, GET/POST/PUT categories/skills/me/skills, frontend My Skills page and picker).
- **Phase 4 (US2)**: T027–T031 — Manager validate skills and approve certifications.
- **Phase 5 (US3)**: T032–T037 — Reports (skill-gaps, team-capability, heatmap) and report pages.
- **Phase 6 (US4)**: T038–T041 — Certification upload and evidence flow.
- **Phase 7 (Polish)**: T042–T044 — Docs, security review, quickstart validation.

Use `specs/main/tasks.md` for full task list and order. Wire the reference models and router in `backend/` to ITP's ORM, HTTP server, and auth, then implement the remaining phases per the contracts in `specs/main/contracts/`.
