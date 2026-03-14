# Feature Specification: Skill Matrix Module

**Feature Branch**: `001-skill-matrix-module`  
**Created**: 2025-03-13  
**Status**: Draft  
**Input**: Skill Matrix Module integrated into In Time Pro (ITP); employees, managers, and leadership manage and view employee skills across the organization.

---

## 1. Module Objective

The Skill Matrix module provides a centralized way to capture, maintain, and use employee capability data within In Time Pro (ITP). Its purpose is to:

- **Workforce visibility**: Give the organization a single view of who has which skills and at what level, so staffing and planning decisions are data-driven.
- **Project allocation**: Enable managers and staffing functions to match project needs to available skills (by category, level, and validation status) and reduce skill mismatch.
- **Capability mapping**: Maintain a structured skill framework (categories, subcategories, skills, definitions) so capability is comparable across teams and roles.
- **Employee development**: Let employees track their own skills and certifications, see progression over time, and align with development plans; support managers and L&D in identifying gaps and opportunities.

All features and workflows MUST support these four objectives without duplicating employee or org data that ITP already owns.

---

## 2. Actors / Roles

| Role | Description | Primary use of the module |
|------|-------------|---------------------------|
| **Employee** | Individual contributor; owns their skill profile | Add/update skills, set proficiency, upload certifications, view own progress |
| **Manager** | Has direct reports; responsible for team capability | Validate/approve employee skills and certifications, view team distribution, run gap analysis |
| **HR Admin** | Configures framework and permissions | Manage skill categories, subcategories, skill definitions; manage permissions and taxonomy |
| **Leadership** | Executive or cross-org view | View organization-wide reports, skill heatmaps, gap analysis, and capability summaries |

Access to data and actions MUST be scoped by role; the system MUST NOT expose data or actions beyond what each role is permitted to do.

---

## 3. Skill Structure

Skills are organized in a strict hierarchy used across the organization.

| Level | Description | Examples |
|-------|-------------|----------|
| **Skill Category** | Top-level domain | Development, QA, Cloud, Communication |
| **Subcategory** | Area within a category | Frontend, Backend, Database, Automation |
| **Skill Name** | Concrete technology or capability | React, NodeJS, SQL, AWS, Selenium |
| **Skill Definition** | Clear description of what the skill means and how it is applied | Short text; used for consistency and reporting |

- Every skill MUST belong to exactly one subcategory; every subcategory to one category.
- Skill names and definitions are maintained in the shared framework (managed by HR Admin); employees select from this framework when adding skills to their profile.
- The framework MAY support display order and active/deprecated flags so that obsolete skills can be hidden from new selection while preserving historical data.

---

## 4. Proficiency Framework

Skill levels are standardized so that ratings are comparable across people and teams.

| Level | Criteria (measurable) |
|-------|------------------------|
| **Beginner** | Basic understanding; can perform simple tasks with guidance; limited independent application |
| **Intermediate** | Can work independently on routine tasks; applies the skill in known contexts; may need support for complex or novel situations |
| **Advanced** | Experienced across multiple projects; handles complex and novel situations; can guide others in routine use |
| **Expert** | Subject matter authority; drives standards, design, or strategy; trains or mentors others; recognized by peers or leadership |

- Only these four levels are valid for any skill in the framework.
- Definitions and criteria MUST be visible (e.g. in UI or documentation) so employees and managers can assess consistently.
- The same scale applies to all skills; role or category-specific overrides are out of scope unless explicitly added later.

---

## 5. Skill Rating Mechanism

Skill levels can be established or supported by multiple sources. The system MUST support at least one of the following per skill entry; multiple sources MAY be combined for higher confidence.

| Mechanism | Description | Who performs |
|-----------|-------------|--------------|
| **Self assessment** | Employee sets or updates their own level for a skill | Employee |
| **Manager assessment** | Manager sets or confirms level (e.g. after review or project observation) | Manager |
| **Peer validation** | Another colleague (e.g. project peer) confirms or suggests level | Peer (as configured) |
| **System-generated rating** | Level or confidence derived from project experience, certifications, or assessments | System (based on rules/config) |

- The system MUST record which mechanism(s) apply to each skill level and, where relevant, who performed the assessment (e.g. manager id, peer id).
- Manager approval or validation MUST NOT be implied without an explicit manager action (non-negotiable).

---

## 6. Skill Assessment Methods

Validation and evidence can come from several methods; these feed into the rating mechanism above.

| Method | Description |
|--------|-------------|
| **Technical assessments** | Quizzes, tests, or practical evaluations; results may suggest or lock a level |
| **Certification uploads** | Employee uploads a certificate; manager or system can link it to a skill and use it as evidence for level |
| **Project experience tagging** | Projects (from ITP) tagged with required skills; participation can contribute to system-generated or manager assessment |
| **Periodic evaluation** | Scheduled reviews (e.g. with manager) where levels are confirmed or updated and recorded |

- Certifications MUST include a valid document (file); supported formats and size limits (e.g. PDF, JPG, PNG; max 5MB) MUST be enforced.
- Assessment method and evidence (e.g. certification id, assessment id, project id) SHOULD be recordable per skill entry for audit and transparency.

---

## 7. Employee Skill Profile

Employees interact with the module through a single, coherent skill profile.

- **Add skills**: Select from the organization skill framework (category → subcategory → skill), set proficiency level, and optionally add evidence (e.g. projects worked, certification). Duplicate skill entries for the same employee and skill are not allowed.
- **Update skill levels**: Change proficiency over time; previous level or history MAY be retained for progress visibility.
- **Upload certifications**: Attach certificate documents and link them to skills; certifications are stored and can be approved by manager or used as evidence for level.
- **View skill progress**: See current skills and levels, certification status, and (where supported) a timeline or history of changes.

The profile MUST respect role-based access: employees see and edit only their own data within the allowed actions above.

---

## 8. Manager / Admin Controls

**Managers**

- **Approve skills**: Explicitly approve or reject employee self-assessed skills (or certification links); approval state and approver identity MUST be stored.
- **Modify skill levels**: Where permitted, set or adjust employee skill levels (e.g. after observation or assessment) and record the rating mechanism as manager assessment.
- **Track team skill distribution**: View dashboards or reports showing skill coverage, levels, and validation status for their direct reports (or configured team).

**Admins (HR Admin)**

- **Manage skill categories and subcategories**: Create, edit, reorder, and deprecate categories and subcategories.
- **Define skill framework**: Add, edit, and deprecate skill names and definitions within the taxonomy.
- **Manage permissions**: Configure which roles can perform which actions (e.g. who can validate, who can edit framework, who can see reports).

Access control MUST enforce these boundaries; any deviation (e.g. cross-team visibility) MUST be configurable and auditable.

---

## 9. Reporting & Insights

Analytics and reporting support workforce visibility and planning.

| Feature | Purpose |
|---------|---------|
| **Skill gap analysis** | Compare required skills (e.g. for a project or team) vs. available skills; highlight shortages and surpluses |
| **Team capability reports** | Show skill distribution, levels, and validation status by team or org unit |
| **Project skill matching** | Match project skill requirements to employees (or teams) by skill and level to support staffing |
| **Organization skill heatmap** | Visualize coverage and density of skills across the organization (e.g. by category, subcategory, or geography) |

- Reports MUST respect role-based access (e.g. managers see their teams; leadership sees org-wide).
- Data MUST be derived from the same skill framework and proficiency scale so that metrics are consistent.

---

## 10. Integration

The Skill Matrix module MUST integrate with existing ITP modules; it MUST NOT duplicate employee or org structure.

| ITP module | Integration intent |
|------------|--------------------|
| **Employee profiles** | Use employee identity and org/manager from ITP; link skill profile to the same employee record; single sign-on and role context from ITP |
| **Project allocation** | Consume or expose skill data so that staffing and allocation can consider skills and levels; avoid duplicate project or assignment data |
| **Performance review** | Optionally feed skill progression or gap data into review context; no mandatory two-way link in initial scope |
| **Learning and development** | Use skill gap and capability data to inform L&D; optionally link learning outcomes or certifications back to skill levels |

- Integration MUST be specified via contracts (APIs or events) so that skill data can be consumed and, where needed, updated by other modules without tight coupling.
- Employee and org data (name, manager, org unit) SHOULD be read from ITP where possible; the Skill Matrix stores only references (e.g. employee id) and skill-specific data.

---

## 11. User Workflow

**Employee skill update**

1. Employee opens Skill Matrix / My Skill Profile.
2. Adds a new skill (category → subcategory → skill, level, optional projects/certification) or edits an existing skill level.
3. Submits; system validates (no duplicates, level in range, taxonomy valid) and saves.
4. Optional: manager is notified for validation; employee sees status (e.g. pending approval).

**Manager approval**

1. Manager sees pending validations (e.g. new or changed skills, certification uploads) for direct reports.
2. Reviews and approves or rejects; optionally adjusts level or adds comment.
3. System records approver, timestamp, and outcome; skill or certification status is updated.

**Skill verification**

1. Verification can be triggered by manager (explicit approval), by peer (if enabled), or by system (e.g. certification linked, assessment passed).
2. System records verification method and who performed it; skill entry shows as validated when at least one verification is present and accepted.

---

## 12. Notifications

The system SHOULD support configurable notifications for the following (exact channels—e.g. in-app, email—are implementation-defined):

| Notification | Trigger | Typical recipient |
|--------------|---------|-------------------|
| **Skill update reminders** | Periodic (e.g. quarterly) or when profile is stale | Employee |
| **Manager approvals** | Employee submits skill or certification for validation | Manager |
| **Certification expiry** | Certification has an expiry date and is nearing or past | Employee, optionally Manager |
| **Skill gap alerts** | A defined gap (e.g. team or project) is detected or exceeds threshold | Manager, Leadership (as configured) |

- Notification content MUST be role-appropriate and MUST NOT expose data beyond the recipient’s permissions.
- Opt-out or frequency settings SHOULD be available where applicable.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Employee Adds and Updates Own Skills (Priority: P1)

As an employee, I can add skills from the organization skill framework, set my proficiency level (Beginner–Expert), and update my skills over time so that my capabilities are visible for staffing and development.

**Why this priority**: Foundation for all other flows; no skill data without employee input.

**Independent Test**: Employee logs in, selects Category → Subcategory → Skill, sets level, saves; skill appears on profile and is available for reports.

**Acceptance Scenarios**:

1. **Given** I am an employee, **When** I add a skill with a level and save, **Then** the skill is stored and associated with my profile.
2. **Given** I have an existing skill, **When** I change the proficiency level and save, **Then** the updated level is persisted and can be reflected in progress view.
3. **Given** I am on the skill matrix UI, **When** I browse the framework, **Then** I see Category → Subcategory → Skill with definitions.

---

### User Story 2 - Manager Validates Employee Skills (Priority: P2)

As a manager, I can review and validate my direct reports’ self-assessed skills (approve or request changes) and approve certification uploads so that capability data is credible for staffing decisions.

**Why this priority**: Validation is required for trust in skill data; enables manager approval workflow.

**Independent Test**: Manager opens team view, selects an employee’s skill or certification, validates or rejects; validation method and validator are recorded.

**Acceptance Scenarios**:

1. **Given** an employee has submitted a self-assessed skill, **When** I as their manager validate it, **Then** the skill is marked validated and my identity and method are recorded.
2. **Given** an employee has uploaded a certification, **When** I approve it, **Then** the certification is linked to the relevant skill (if applicable) and approval is recorded.
3. **Given** I am a manager, **When** I view my team’s skills, **Then** I see capability distribution and validation status per skill.

---

### User Story 3 - View Reports and Skill Gaps (Priority: P3)

As HR Admin or Leadership, I can view skill gap analysis, team capability dashboards, and organization skill heatmaps so that we can plan staffing and L&D.

**Why this priority**: Delivers measurable outcomes (visibility, gap reduction) after data capture and validation exist.

**Independent Test**: User with appropriate role opens reporting, selects skill gap analysis or heatmap; report shows coverage and gaps within their permission scope.

**Acceptance Scenarios**:

1. **Given** I have HR Admin or Leadership role, **When** I open Skill Gap Analysis, **Then** I see gaps by team/category/skill within my scope.
2. **Given** I open Team Capability Dashboard, **When** I select a team I am allowed to see, **Then** I see skill distribution and levels for that team.
3. **Given** I open Organization Skill Heatmap, **When** I view by category/subcategory, **Then** I see coverage and density across the org (or my scope).

---

### User Story 4 - Certifications and Evidence (Priority: P4)

As an employee, I can upload certifications and link them to skills; the system records evidence so that validation and audits can use it.

**Why this priority**: Supports multi-source validation and manager approval of certifications.

**Independent Test**: Employee uploads a certificate (PDF/JPG/PNG within size limit), links to a skill; manager can approve; evidence is stored with source type.

**Acceptance Scenarios**:

1. **Given** I am an employee, **When** I upload a certification and link it to a skill, **Then** the certification is stored and associated with that skill and my profile.
2. **Given** a certification is uploaded, **When** a manager approves it, **Then** the skill level can be updated or confirmed based on that evidence.
3. **Given** I upload a file, **When** it exceeds size limit or is not PDF/JPG/PNG, **Then** the system rejects it and informs me of the constraint.

---

### Edge Cases

- What happens when an employee adds a skill that is later removed or deprecated from the framework? (Historical link retained; skill hidden from new selection; existing profile entries remain valid.)
- How does the system handle duplicate or conflicting validations (e.g. manager and peer disagree)? (Policy: e.g. manager override, or most recent; must be defined and recorded.)
- What happens when an employee changes manager? (Validation history remains; new manager can validate going forward.)
- How does the system handle very large frameworks (e.g. 1000+ skills)? (Pagination, search, and scoped pickers so that selection remains usable.)
- What if a certification has no expiry date? (Expiry notifications do not apply; optional field.)

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST organize skills as Category → SubCategory → Skill with definitions (structured skill hierarchy).
- **FR-002**: System MUST support proficiency levels Beginner, Intermediate, Advanced, Expert consistently for all skills.
- **FR-003**: System MUST support at least one of: Self Assessment, Manager Validation, Peer Validation, System-Generated Rating per skill level.
- **FR-004**: System MUST record who validated (or assessed) and by which method for each skill level where applicable.
- **FR-005**: Employees MUST be able to add and update their own skills and upload certifications; Managers MUST be able to validate and approve; HR Admin and Leadership MUST have access per defined role permissions.
- **FR-006**: System MUST integrate with ITP for employee identity and org structure (no duplication); integration points MUST include Employee Profile, Project Allocation, and SHOULD include Performance Review and L&D where specified.
- **FR-007**: System MUST provide Skill Gap Analysis, Team Capability Dashboard, and Organization Skill Heatmap (or equivalent) for authorized roles.
- **FR-008**: Skill framework editing (categories, subcategories, skills) MUST be restricted to HR Admin (or configured role).
- **FR-009**: Certifications MUST include a valid document; supported formats MUST be PDF, JPG, PNG; file size MUST be limited (e.g. 5MB).
- **FR-010**: Skill entries MUST NOT be duplicated (one current record per employee–skill pair).
- **FR-011**: System SHOULD support configurable notifications for skill update reminders, manager approvals, certification expiry, and skill gap alerts.

### Key Entities

- **Category**: Top-level skill grouping (e.g. Development, QA, Cloud); has many SubCategories.
- **SubCategory**: Grouping under a Category (e.g. Frontend, Backend); has many Skills.
- **Skill**: Leaf in the framework with name and definition; belongs to one SubCategory.
- **EmployeeSkill**: An employee’s proficiency for a skill (level, validation method, validator, evidence); one current record per (employee, skill).
- **Certification**: Uploaded document linked to an employee and optionally to a Skill; has approval state and metadata (name, issuer, date, file reference).
- **Employee**: Referenced from ITP (identity and org); owns EmployeeSkills and Certifications; no local copy of full profile beyond reference.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Skill coverage across the organization is measurable (e.g. percentage of employees with at least one skill, coverage by category).
- **SC-002**: Time to staff projects using skill data is reduced compared to baseline (e.g. before rollout).
- **SC-003**: Identified skill gaps are visible and actionable (gap reports consumed by L&D or staffing).
- **SC-004**: Workforce capability is visible to Leadership and HR via dashboards and heatmaps within permission scope.
- **SC-005**: Employees can complete adding or updating a skill in under three minutes using the standard flow.
- **SC-006**: Manager validation status is recorded for at least one validation method (self, manager, peer, or system) per skill entry where validation is required.

---

## Assumptions

- ITP already provides employee identity, org structure, and manager relationship; the Skill Matrix consumes these and does not replicate them.
- Authentication and authorization are delegated to ITP; the Skill Matrix enforces role-based access on top of ITP context.
- Initial scope does not include automatic skill detection from code repositories, external learning integrations, or mandatory performance appraisal linkage.
- Notification channels (in-app, email, etc.) and frequency are implementation choices; the spec requires that the listed notification types be supportable.
- Skill framework size is assumed to be manageable with standard UI patterns (search, filters, pagination) up to hundreds of skills per category/subcategory.
