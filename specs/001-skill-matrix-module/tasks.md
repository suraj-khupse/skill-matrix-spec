---
description: "Task list for Skill Matrix Module implementation"
---

# Tasks: Skill Matrix Module

**Input**: Design documents from `specs/001-skill-matrix-module/`  
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: Not explicitly requested in the feature specification; test tasks are omitted. Add contract or integration tests per ITP standards if desired.

**Organization**: Tasks are grouped by user story so each story can be implemented and tested independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story this task belongs to (US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

Module lives inside ITP repo per `specs/001-skill-matrix-module/plan.md`:

- **Backend**: `src/SkillMatrix/Models/`, `src/SkillMatrix/Services/`, `src/SkillMatrix/Api/`
- **Tests**: `tests/SkillMatrix/Contract/`, `tests/SkillMatrix/Integration/`

Adjust paths to match ITP conventions (e.g. PascalCase for .NET, camelCase for Node).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize Skill Matrix module within ITP and register with auth and routing.

- [x] T001 Create Skill Matrix module folder structure (src/SkillMatrix/Models, src/SkillMatrix/Services, src/SkillMatrix/Api) per specs/001-skill-matrix-module/plan.md
- [x] T002 Register Skill Matrix API route prefix (e.g. /api/skill-matrix) and ensure ITP auth middleware applies to it in ITP startup or module registration
- [x] T003 [P] Add Skill Matrix module to ITP solution or package configuration and dependency list

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story. All entities and framework read/write so employees can add skills from the taxonomy.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T004 Create database migrations for Category, SubCategory, Skill, EmployeeSkill, Certification tables per specs/001-skill-matrix-module/data-model.md
- [x] T005 [P] Create Category entity/model in src/SkillMatrix/Models/
- [ ] T006 [P] Create SubCategory entity/model in src/SkillMatrix/Models/
- [x] T007 [P] Create Skill entity/model in src/SkillMatrix/Models/
- [ ] T008 [P] Create EmployeeSkill entity/model in src/SkillMatrix/Models/
- [x] T009 [P] Create Certification entity/model in src/SkillMatrix/Models/
- [x] T010 Implement framework read service (list categories, list subcategories by category, list skills with optional category/subcategory filter) in src/SkillMatrix/Services/FrameworkService (or equivalent)
- [x] T011 Implement GET /api/skill-matrix/categories, GET /api/skill-matrix/categories/{id}, GET /api/skill-matrix/skills in src/SkillMatrix/Api/ per specs/001-skill-matrix-module/contracts/api-skill-matrix.md
- [x] T012 Implement HR Admin framework write (create/update/delete Category, SubCategory, Skill) with role check in src/SkillMatrix/Services/ and src/SkillMatrix/Api/
- [x] T013 Configure role-based access for Skill Matrix (resolve Employee, Manager, HR Admin, Leadership from ITP context) and enforce per specs/001-skill-matrix-module/spec.md section 2

**Checkpoint**: Foundation ready — framework is readable and writable by HR Admin; all entities exist; user story implementation can begin.

---

## Phase 3: User Story 1 — Employee Adds and Updates Own Skills (Priority: P1) 🎯 MVP

**Goal**: Employee can add skills from the framework, set proficiency level (Beginner–Expert), and update levels; data appears on profile and is available for reports.

**Independent Test**: Employee logs in, selects Category → Subcategory → Skill, sets level, saves; skill appears on profile; GET /me/skills returns it.

### Implementation for User Story 1

- [x] T014 [P] [US1] Implement EmployeeSkillService (add skill for current employee, update level, list my skills) in src/SkillMatrix/Services/EmployeeSkillService
- [x] T015 [US1] Implement GET /api/skill-matrix/me/skills in src/SkillMatrix/Api/ per contracts/api-skill-matrix.md
- [x] T016 [US1] Implement POST /api/skill-matrix/me/skills and PUT /api/skill-matrix/me/skills/{employeeSkillId} in src/SkillMatrix/Api/
- [ ] T017 [US1] Add validation in EmployeeSkillService: no duplicate (employee_id, skill_id), level in [Beginner, Intermediate, Advanced, Expert], skill_id exists and is_active
- [x] T018 [US1] Resolve current employee_id from ITP auth context in me/skills endpoints and pass to EmployeeSkillService

**Checkpoint**: User Story 1 complete — employee can add/update skills and see them on profile; independently testable.

---

## Phase 4: User Story 2 — Manager Validates Employee Skills (Priority: P2)

**Goal**: Manager can validate or reject direct reports’ skills and approve certification uploads; validation method and validator are recorded.

**Independent Test**: Manager opens team view, selects employee skill or certification, validates or approves; validated_by_id and validated_at are set.

### Implementation for User Story 2

- [x] T019 [US2] Implement POST /api/skill-matrix/employees/{employeeId}/skills/{employeeSkillId}/validate (body: validation_method, notes) in src/SkillMatrix/Api/
- [x] T020 [US2] Implement validate logic in EmployeeSkillService (set validation_method, validated_by_id, validated_at; enforce manager is report’s manager per ITP)
- [x] T021 [US2] Implement GET /api/skill-matrix/employees/{employeeId}/skills with manager scope check (only direct reports or permitted team) in src/SkillMatrix/Api/
- [ ] T022 [US2] Implement Certification approval: POST /api/skill-matrix/certifications/{certificationId}/approve (body: approval_status) and approval logic in src/SkillMatrix/Services/ and Api/
- [x] T023 [US2] Resolve manager_id or direct reports from ITP for scope checks in validate and employee skills endpoints

**Checkpoint**: User Stories 1 and 2 work — manager can validate skills and approve certifications; independently testable.

---

## Phase 5: User Story 3 — View Reports and Skill Gaps (Priority: P3)

**Goal**: HR Admin and Leadership can view skill gap analysis, team capability dashboard, and organization skill heatmap within their permission scope.

**Independent Test**: User with HR Admin or Leadership role opens reports; skill-gaps, team-capability, heatmap return data per contract and scope.

### Implementation for User Story 3

- [x] T024 [US3] Implement skill gap analysis (GET /api/skill-matrix/reports/skill-gaps with filters) in src/SkillMatrix/Services/ReportsService and src/SkillMatrix/Api/ per contracts/api-skill-matrix.md
- [x] T025 [US3] Implement team capability report (GET /api/skill-matrix/reports/team-capability) in src/SkillMatrix/Services/ReportsService and Api/
- [ ] T026 [US3] Implement organization skill heatmap (GET /api/skill-matrix/reports/heatmap) in src/SkillMatrix/Services/ReportsService and Api/
- [x] T027 [US3] Enforce role-based access on report endpoints (Manager: own team; HR Admin/Leadership: org or configured scope) per spec section 2 and 9

**Checkpoint**: User Stories 1–3 work — reports are available to authorized roles; independently testable.

---

## Phase 6: User Story 4 — Certifications and Evidence (Priority: P4)

**Goal**: Employee can upload certifications (PDF/JPG/PNG, max 5MB), link to skill; manager can approve; evidence is stored for validation and audit.

**Independent Test**: Employee uploads certificate, links to skill; GET /me/certifications shows it; manager approves; approval recorded.

### Implementation for User Story 4

- [x] T028 [US4] Implement certification file upload with validation (formats PDF/JPG/PNG, max 5MB) and store file_ref via ITP document storage in src/SkillMatrix/Services/CertificationService
- [x] T029 [US4] Implement POST /api/skill-matrix/me/certifications (skill_id, name, issuer, issued_date, file) in src/SkillMatrix/Api/
- [x] T030 [US4] Implement GET /api/skill-matrix/me/certifications in src/SkillMatrix/Api/
- [x] T031 [US4] Persist Certification with employee_id (from ITP context), optional skill_id, name, issuer, issued_date, file_ref, approval_status Pending in src/SkillMatrix/Services/CertificationService

**Checkpoint**: All four user stories work — certifications can be uploaded, listed, and approved; independently testable.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Documentation and validation across the module.

- [ ] T032 [P] Update quickstart steps and runbook in specs/001-skill-matrix-module/quickstart.md or docs/ if ITP has a docs folder
- [x] T033 Run quickstart validation per specs/001-skill-matrix-module/quickstart.md (auth, GET categories, GET me/skills, add skill, reports)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately.
- **Foundational (Phase 2)**: Depends on Setup — BLOCKS all user stories.
- **User Stories (Phases 3–6)**: All depend on Foundational completion. US2 and US4 both touch Certification (US2 approve, US4 upload); US3 reads from all entities.
- **Polish (Phase 7)**: Depends on desired user stories being complete.

### User Story Dependencies

- **US1 (P1)**: After Foundational only — no dependency on other stories.
- **US2 (P2)**: After Foundational; uses EmployeeSkill and Certification; manager scope from ITP.
- **US3 (P3)**: After Foundational; reads framework and EmployeeSkill (and optionally Certification) for reports.
- **US4 (P4)**: After Foundational; creates Certification; manager approval in US2 consumes certifications.

### Within Each User Story

- Models are in Foundational; services then endpoints.
- Validation and role checks in service or endpoint layer per spec.

### Parallel Opportunities

- Phase 1: T003 [P] can run in parallel with T001/T002.
- Phase 2: T005–T009 [P] (all models) can run in parallel; T010–T013 are sequential after models.
- Phase 3: T014 [P] can start once Foundational is done; T015–T018 build on T014.
- Phases 4–6: Different stories can be worked in parallel by different developers after Foundational.
- Phase 7: T032 [P] can run in parallel with T033.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1.
4. **STOP and VALIDATE**: Test add/update skills and GET /me/skills per quickstart.
5. Deploy/demo if ready.

### Incremental Delivery

1. Setup + Foundational → foundation ready.
2. Add US1 → test independently → deploy (MVP).
3. Add US2 → validate skills and approve certs → deploy.
4. Add US3 → reports → deploy.
5. Add US4 → certification upload and list → deploy.
6. Polish (quickstart, docs).

### Parallel Team Strategy

- Team completes Setup + Foundational together.
- Then: Developer A — US1; Developer B — US2; Developer C — US3; Developer D — US4 (or pair US2/US4). Stories integrate via shared entities and APIs.

---

## Notes

- [P] tasks = different files, no dependencies.
- [Story] label maps task to user story for traceability.
- Each user story is independently testable per spec acceptance scenarios.
- Commit after each task or logical group.
- Resolve employee_id, manager_id, and roles from ITP context; do not duplicate employee/org data (constitution Principle IV).
