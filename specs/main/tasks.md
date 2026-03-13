---
description: "Task list for Skill Matrix Module implementation"
---

# Tasks: Skill Matrix Module

**Input**: Design documents from `specs/main/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Not explicitly requested in spec; no test-only tasks. Validation via quickstart in Polish phase.

**Organization**: Tasks are grouped by user story and foundation so each story can be implemented and tested independently.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story (US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **Web app** (per plan.md): `backend/src/`, `frontend/src/`, `backend/tests/`, `frontend/tests/`
- Adjust paths if ITP repo structure differs (e.g. `apps/itp-backend/`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure aligned with ITP

- [x] T001 Create Skill Matrix module structure per plan: backend/src/models, backend/src/services, backend/src/api, backend/tests, frontend/src/components, frontend/src/pages, frontend/src/services, frontend/tests
- [x] T002 Initialize backend module with ITP-aligned framework and dependencies (ORM, API stack) in backend/
- [x] T003 [P] Configure linting and formatting for backend and frontend per ITP norms

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Setup database schema and migrations for Skill Matrix tables (Category, SubCategory, Skill, EmployeeSkill, Certification) per data-model.md
- [x] T005 [P] Integrate with ITP authentication and role resolution (Employee, Manager, HR/Admin, Leadership) in backend
- [x] T006 [P] Setup Skill Matrix API routing and middleware under /api/skill-matrix in backend/src/api/
- [x] T007 [P] Create Category model in backend/src/models/ (id, name, description, display_order, created_at, updated_at, created_by)
- [x] T008 [P] Create SubCategory model in backend/src/models/ (id, category_id, name, description, display_order, created_at, updated_at)
- [x] T009 [P] Create Skill model in backend/src/models/ (id, sub_category_id, name, definition, display_order, is_active, created_at, updated_at)
- [x] T010 Create EmployeeSkill model in backend/src/models/ (id, employee_id, skill_id, level, validation_method, validated_by_id, validated_at, notes, created_at, updated_at)
- [x] T011 Create Certification model in backend/src/models/ (id, employee_id, skill_id, name, issuer, issued_date, file_ref, approval_status, approved_by_id, approved_at, created_at, updated_at)
- [x] T012 Configure error handling and logging for Skill Matrix API in backend/src/api/
- [x] T013 Setup environment configuration for Skill Matrix (DB connection, ITP base URL if needed) in backend
- [x] T014 [P] Implement POST/PUT/DELETE /api/skill-matrix/categories with HR/Admin-only role check in backend/src/api/
- [x] T015 [P] Implement POST/PUT/DELETE for subcategories (POST /categories/{id}/subcategories, PUT/DELETE subcategories) with HR/Admin-only role check in backend/src/api/
- [x] T016 [P] Implement POST/PUT/DELETE (or PATCH is_active) for skills with HR/Admin-only role check in backend/src/api/
- [x] T017 Create Admin/Framework editing page (HR/Admin only) for categories, subcategories, and skills in frontend/src/pages/

**Checkpoint**: Foundation ready — framework is readable by all and editable by HR/Admin; user story implementation can begin

---

## Phase 3: User Story 1 — Employee Adds and Updates Own Skills (Priority: P1) 🎯 MVP

**Goal**: Employees can add skills from the framework, set level (Beginner–Expert), and update over time.

**Independent Test**: Employee logs in, selects Category → SubCategory → Skill, sets level, saves; skill appears on profile and in reports.

### Implementation for User Story 1

- [ ] T018 [US1] Implement SkillMatrixService (read framework, CRUD employee skills for current user) in backend/src/services/ (e.g. skill-matrix-service)
- [ ] T019 [US1] Implement GET /api/skill-matrix/categories and GET /api/skill-matrix/categories/{id} in backend/src/api/
- [ ] T020 [US1] Implement GET /api/skill-matrix/skills with optional category_id, sub_category_id filters (support pagination for large frameworks per research.md) in backend/src/api/
- [ ] T021 [US1] Implement GET /api/skill-matrix/me/skills, POST /api/skill-matrix/me/skills, PUT /api/skill-matrix/me/skills/{id} in backend/src/api/
- [ ] T022 [US1] Enforce role (current user = employee) and employee_id scope for /me/skills in backend
- [ ] T023 [P] [US1] Create skill picker component (Category → SubCategory → Skill with definitions) in frontend/src/components/
- [ ] T024 [P] [US1] Create proficiency level selector component (Beginner, Intermediate, Advanced, Expert) in frontend/src/components/
- [ ] T025 [US1] Implement My Skills page and Skill Matrix API client in frontend/src/pages/ and frontend/src/services/
- [ ] T026 [US1] Wire skill picker and level selector to My Skills page; save and update via API

**Checkpoint**: User Story 1 complete — employee can add/update own skills independently

---

## Phase 4: User Story 2 — Manager Validates Employee Skills (Priority: P2)

**Goal**: Managers can validate direct reports’ skills and approve certification uploads.

**Independent Test**: Manager opens team view, validates an employee’s skill or approves a certification; validation method and validator are recorded.

### Implementation for User Story 2

- [ ] T027 [US2] Implement GET /api/skill-matrix/employees/{employeeId}/skills with manager/HR role check in backend/src/api/
- [ ] T028 [US2] Implement POST /api/skill-matrix/employees/{employeeId}/skills/{employeeSkillId}/validate (body: validation_method, notes) in backend/src/api/
- [ ] T029 [US2] Implement service method for team capability (direct reports’ skills) in backend/src/services/
- [ ] T030 [US2] Create Team skills page and validation UI (validate button, notes) in frontend/src/pages/
- [ ] T031 [US2] Implement POST /api/skill-matrix/certifications/{id}/approve (body: approval_status Approved|Rejected) and enforce manager role in backend/src/api/

**Checkpoint**: User Stories 1 and 2 work independently

---

## Phase 5: User Story 3 — View Reports and Skill Gaps (Priority: P3)

**Goal**: HR/Admin and Leadership can view skill gap analysis, team capability dashboard, and organization heatmap.

**Independent Test**: Admin opens reporting, selects skill gap analysis or heatmap; report shows coverage and gaps.

### Implementation for User Story 3

- [ ] T032 [US3] Implement GET /api/skill-matrix/reports/skill-gaps with optional org_unit_id, category_id, skill_id in backend/src/api/
- [ ] T033 [US3] Implement GET /api/skill-matrix/reports/team-capability with manager_id or team_id, optional category_id in backend/src/api/
- [ ] T034 [US3] Implement GET /api/skill-matrix/reports/heatmap with optional category_id, sub_category_id in backend/src/api/
- [ ] T035 [US3] Create Skill Gap Analysis report page in frontend/src/pages/
- [ ] T036 [US3] Create Team Capability Dashboard page in frontend/src/pages/
- [ ] T037 [US3] Create Organization Skill Heatmap page in frontend/src/pages/

**Checkpoint**: All report views functional for authorized roles

---

## Phase 6: User Story 4 — Certifications and Evidence (Priority: P4)

**Goal**: Employees can upload certifications and link to skills; evidence is stored for validation and audit.

**Independent Test**: Employee uploads a certificate, links to a skill; manager can approve; evidence and source visible in audit.

### Implementation for User Story 4

- [ ] T038 [US4] Implement POST /api/skill-matrix/me/certifications and GET /api/skill-matrix/me/certifications in backend/src/api/
- [ ] T039 [US4] Implement file upload and file_ref storage for certification documents in backend (per ITP storage pattern)
- [ ] T040 [US4] Create certification upload UI and link-to-skill selection in frontend/src/pages/ and frontend/src/components/
- [ ] T041 [US4] Ensure certification approval flow and evidence (source, validator) visible in skill/audit views in frontend

**Checkpoint**: Certifications and evidence flow complete

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T042 [P] Documentation updates (quickstart steps, API notes) in docs/ or specs/main/quickstart.md
- [ ] T043 Review and harden role-based access and error handling across all endpoints
- [ ] T044 Run quickstart.md validation (API and UI flows per quickstart.md)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundational)**: Depends on Setup — BLOCKS all user stories
- **Phases 3–6 (User Stories)**: All depend on Foundational; can proceed in order P1→P2→P3→P4 or parallel if staffed
- **Phase 7 (Polish)**: Depends on completion of desired user stories

### User Story Dependencies

- **US1 (P1)**: After Foundational only — no dependency on other stories
- **US2 (P2)**: After Foundational; uses same framework and EmployeeSkill; extends with validation and certifications
- **US3 (P3)**: After Foundational; reads same data; can run in parallel with US1/US2 once Foundation is done
- **US4 (P4)**: Builds on certification model and manager approval (US2); upload and link-to-skill are independent

### Parallel Opportunities

- T007, T008, T009 can run in parallel (different model files)
- T014, T015, T016 can run in parallel (framework CRUD endpoints)
- T023, T024 can run in parallel (different components)
- US2, US3, US4 implementation can be parallelized across developers after Foundation and US1

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup  
2. Complete Phase 2: Foundational  
3. Complete Phase 3: User Story 1  
4. **STOP and VALIDATE**: Test employee add/update skills independently  
5. Deploy/demo if ready  

### Incremental Delivery

1. Setup + Foundational → foundation ready (including HR/Admin framework editing)  
2. Add US1 → test independently → deploy (MVP!)  
3. Add US2 → test validation/approval → deploy  
4. Add US3 → test reports → deploy  
5. Add US4 → test certifications → deploy  

---

## Notes

- [P] = parallelizable (different files, no blocking deps)
- [USn] = maps to user story for traceability
- Each user story is independently testable per spec
- **FR-008**: Framework editing (T014–T017) is in Phase 2 so HR/Admin can manage categories, subcategories, and skills before or alongside employee usage
- Edge cases (deprecated skill, conflicting validations, manager change): data-model and spec describe behavior; pagination/filtering for large frameworks is reflected in T020 (GET /skills filters)
- Commit after each task or logical group
- Paths assume backend/ and frontend/ at repo root; align with ITP structure when integrating
