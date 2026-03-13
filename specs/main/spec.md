# Feature Specification: Skill Matrix Module

**Feature Branch**: `main`  
**Created**: 2025-03-12  
**Status**: Draft  
**Input**: Skill Matrix module for In Time Pro (ITP) — capture, maintain, and track employee skills; support validation, project allocation, gap analysis, and development planning.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Employee Adds and Updates Own Skills (Priority: P1)

As an employee, I can add skills from the organization skill framework, set my proficiency level (Beginner–Expert), and update my skills over time so that my capabilities are visible for staffing and development.

**Why this priority**: Foundation for all other flows; no skill data without employee input.

**Independent Test**: Employee logs in, selects Category → SubCategory → Skill, sets level, saves; skill appears on profile and in reports.

**Acceptance Scenarios**:

1. **Given** I am an employee, **When** I add a skill with a level and save, **Then** the skill is stored and associated with my profile.
2. **Given** I have an existing skill, **When** I change the proficiency level and save, **Then** the updated level is persisted and audit trail records the change.
3. **Given** I am on the skill matrix UI, **When** I browse the framework, **Then** I see Category → SubCategory → Skill with definitions.

---

### User Story 2 - Manager Validates Employee Skills (Priority: P2)

As a manager, I can review and validate my direct reports’ self-assessed skills (approve or request changes) and approve certification uploads so that capability data is credible for staffing decisions.

**Why this priority**: Validation is required by constitution (Multi-Source Validation); enables trust in skill data.

**Independent Test**: Manager opens team view, selects an employee’s skill, validates or rejects; validation method and validator are recorded.

**Acceptance Scenarios**:

1. **Given** an employee has submitted a self-assessed skill, **When** I as their manager validate it, **Then** the skill is marked validated and my identity and method are recorded.
2. **Given** an employee has uploaded a certification, **When** I approve it, **Then** the certification is linked to the relevant skill and approval is recorded.
3. **Given** I am a manager, **When** I view my team’s skills, **Then** I see capability distribution and validation status per skill.

---

### User Story 3 - View Reports and Skill Gaps (Priority: P3)

As HR/Admin or Leadership, I can view skill gap analysis, team capability dashboards, and organization skill heatmaps so that we can plan staffing and L&D.

**Why this priority**: Delivers measurable outcomes (visibility, gap reduction) after data capture and validation exist.

**Independent Test**: Admin opens reporting, selects skill gap analysis or heatmap; report shows coverage and gaps.

**Acceptance Scenarios**:

1. **Given** I have HR/Admin or Leadership role, **When** I open Skill Gap Analysis, **Then** I see gaps by team/category/skill.
2. **Given** I open Team Capability Dashboard, **When** I select a team, **Then** I see skill distribution and levels for that team.
3. **Given** I open Organization Skill Heatmap, **When** I view by category/subcategory, **Then** I see coverage and density across the org.

---

### User Story 4 - Certifications and Evidence (Priority: P4)

As an employee, I can upload certifications and link them to skills; the system records evidence source so that validation and audits can use it.

**Why this priority**: Supports Multi-Source Validation; can follow P2 (manager approval of certs).

**Independent Test**: Employee uploads a certificate, links to a skill; manager can approve; evidence is stored with source type.

**Acceptance Scenarios**:

1. **Given** I am an employee, **When** I upload a certification and link it to a skill, **Then** the certification is stored and associated with that skill and my profile.
2. **Given** a certification is uploaded, **When** a manager approves it, **Then** the skill level can be updated or confirmed based on that evidence.
3. **Given** skill level is set, **When** viewed in audit, **Then** evidence source (self/manager/peer/system) and who validated are visible.

---

### Edge Cases

- What happens when an employee adds a skill that is later removed from the framework? (e.g. retain historical link with “deprecated” flag or migrate to new skill.)
- How does the system handle duplicate or conflicting validations (e.g. manager and peer disagree)?
- What happens when an employee changes manager? (Validation history remains; new manager can validate going forward.)
- How does the system handle very large frameworks (1000+ skills)? (Pagination, search, and scoped pickers.)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST organize skills as Category → SubCategory → Skill with definitions (Structured Skill Hierarchy).
- **FR-002**: System MUST support proficiency levels Beginner, Intermediate, Advanced, Expert consistently for all skills.
- **FR-003**: System MUST support at least one of: Self Assessment, Manager Validation, Peer Validation, System-Generated Rating per skill level.
- **FR-004**: System MUST record who validated (or assessed) and by which method for each skill level.
- **FR-005**: Employees MUST be able to add and update their own skills and upload certifications; Managers MUST be able to validate and approve; HR/Admin and Leadership MUST have reporting access per role.
- **FR-006**: System MUST integrate with ITP for employee identity and org structure (no duplication); integration points MUST include Employee Profile, Project Allocation, Performance Review, L&D.
- **FR-007**: System MUST provide Skill Gap Analysis, Team Capability Dashboard, and Organization Skill Heatmap (or equivalent) for authorized roles.
- **FR-008**: Skill framework editing (create/edit categories, subcategories, skills) MUST be restricted to defined roles (e.g. HR/Admin).

### Key Entities

- **Category**: Top-level grouping (e.g. Development, QA); has SubCategories.
- **SubCategory**: Grouping under a Category (e.g. Frontend, Automation); has Skills.
- **Skill**: Leaf item with definition; belongs to one SubCategory.
- **EmployeeSkill**: Employee’s proficiency for a Skill (level, validation method, validator, evidence/certifications).
- **Certification**: Uploaded artifact linked to an employee and optionally to a Skill; has approval state.
- **Employee**: Referenced from ITP (identity/org); owns EmployeeSkills and Certifications.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Skill coverage across the organization is measurable (e.g. % of employees with at least one skill, coverage by category).
- **SC-002**: Time to staff projects using skill data is reduced (baseline vs after rollout).
- **SC-003**: Identified skill gaps are visible and actionable (gap reports consumed by L&D/staffing).
- **SC-004**: Workforce capability is visible to Leadership and HR via dashboards and heatmaps.
