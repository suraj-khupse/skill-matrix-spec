<!--
  Sync Impact Report
  Version change: 1.1.1 → 1.2.0
  Modified principles: None
  Added sections: Governed Artifacts (BRD, FRD, Workflow, Non-Negotiables, User Stories); Non-Negotiables (Critical Business Rules)
  Removed sections: None
  Templates: plan-template.md ✅; spec-template.md ✅; tasks-template.md ✅; commands N/A
  New artifacts: specs/main/brd.md ✅; specs/main/frd.md ✅; specs/main/workflow.md ✅; specs/main/non-negotiables.md ✅; specs/main/user-stories.md ✅
  Follow-up TODOs: None
-->

# Skill Matrix Module Constitution

## Problem Statement

The organization uses **In Time Pro (ITP)** as its internal workforce management platform. ITP does not currently provide a structured way to capture and track employee skills. This constitution governs the design of a **Skill Matrix module** integrated into ITP so that employees, managers, and leadership can maintain and view employee capabilities across the organization. The module MUST define how it functions, what information it captures, and how it supports workforce visibility, project allocation, and employee development. Specs and plans MUST serve as the solution proposal and walkthrough for design, workflow, and value of the module.

**Governed artifacts**: The following documents are the source of business and functional requirements and MUST stay consistent with this constitution. They live under `specs/main/` (or the active feature spec folder): **BRD** (Business Requirement Document), **FRD** (Functional Requirement Document), **Workflow**, **Non-Negotiables** (Critical Business Rules), and **User Stories**. Any change to scope, roles, or rules MUST be reflected in these artifacts and in the constitution where principles or governance are affected.

## Design Scope (Problem Alignment)

This constitution governs the Skill Matrix module designed to address the following areas. All specs, plans, and implementations MUST align with the Core Principles and constraints below.

| Area | Governed By |
|------|-------------|
| 1. Module Objective (purpose, employee development, project allocation, capability mapping) | I, III, V |
| 2. Skill Structure (Categories, Sub-Categories, Skill Names, Definitions) | I |
| 3. Skill Levels / Proficiency Framework (Beginner, Intermediate, Advanced, Expert) | I |
| 4. Skill Rating Mechanism (self, manager, peer, system-generated) | II |
| 5. Skill Assessment Methods (assessments, certifications, project experience, periodic evaluations) | II |
| 6. Employee Skill Profile (add/update skills, upload certifications, track progress, view proficiency) | III |
| 7. Manager / Admin Controls (validate skills, approve certs, edit framework, team distribution) | III |
| 8. Reporting & Insights (gap analysis, team capability, project matching, heatmaps) | V |
| 9. Integration with Existing Modules (profiles, project allocation, performance, L&D) | IV |
| 10. User Experience & Workflow (navigation, update workflow, notifications) | III, Development Workflow |

## Core Principles

### I. Structured Skill Hierarchy

Skills MUST be organized as **Category → SubCategory → Skill → Definition**. A single, organization-wide skill framework MUST define categories (e.g. Development, QA, Cloud, Communication), subcategories (e.g. Frontend, Backend, Databases), and skills with clear definitions. Proficiency levels MUST be standardized as **Beginner**, **Intermediate**, **Advanced**, and **Expert**, with criteria or descriptions for each level, and applied consistently across all skills.

**Rationale**: Consistent structure enables capture, reporting, gap analysis, and project matching. Ad-hoc or flat skill lists undermine workforce visibility and automation.

### II. Multi-Source Validation

Skill levels MUST be supportable by at least one of: **Self-Assessment**, **Manager Validation**, **Peer Validation**, or **System-Generated Rating**. Evidence and assessment methods SHOULD include technical assessments, certification uploads, project experience tagging, and periodic evaluations. The system MUST record who validated (or assessed) and by which method.

**Rationale**: Multi-source validation increases credibility of capability data and supports auditability and fairness in staffing and development decisions.

### III. Role-Based Access and Capabilities

Capabilities MUST be scoped by role: **Employees** add/update skills, upload certifications, and track growth; **Managers** validate employee skills, approve certifications, and view team capability distribution; **HR/Admin** and **Leadership** have access to reporting, dashboards, and (where appropriate) skill framework editing. Access to view or change skill data MUST align with these role boundaries. User experience and workflows (navigation, skill update flow, notifications or reminders) MUST support these roles without exposing data beyond permissions.

**Rationale**: Clear role boundaries ensure accountability, privacy, and correct use of the module for staffing and development.

### IV. Integration with In Time Pro (ITP)

The Skill Matrix module MUST integrate with the existing workforce management platform (In Time Pro). Integration points MUST include: **Employee Profile Module**, **Project Allocation System**, **Performance Review System**, and **Learning & Development Programs**. Skill data MUST be available to these systems as defined by contracts; the module MUST NOT duplicate employee identity or org structure where ITP already provides it.

**Rationale**: Integration ensures a single source of truth, supports project allocation and development workflows, and avoids siloed skill data.

### V. Measurable Outcomes

Success of the Skill Matrix module MUST be evaluated against defined metrics: skill coverage across the organization, time-to-staff for projects, reduction in identified skill gaps, and improved workforce visibility. Reporting and insights MUST support **skill gap analysis**, **team capability reports**, **project skill matching**, and **organization skill heatmaps**. Specifications and plans MUST reference these success criteria; implementation SHOULD enable measurement and reporting that supports them.

**Rationale**: Measurable outcomes justify the module and guide prioritization and continuous improvement.

## Non-Negotiables (Critical Business Rules)

These rules are mandatory; specs and implementation MUST comply.

- **Skill framework**: Every skill MUST belong to a category and subcategory. Skill levels MUST follow the standardized 4-tier model: Beginner (basic understanding), Intermediate (can work independently), Advanced (experienced with projects), Expert (subject matter authority). No ad-hoc levels are permitted.
- **Validation**: Skills MUST NOT be marked Manager Approved without an explicit manager action. Certifications MUST include a valid document. Skill entries MUST NOT be duplicated (one current record per employee–skill pair).
- **Data integrity**: Certification file size MUST be limited (e.g. 5MB); supported formats MUST be PDF, JPG, PNG. Skills MUST be mapped to the existing taxonomy (no free-text skill creation unless defined as a separate capability).
- **Access control**: Employee — add/update own skills; Manager — validate skills; Admin — configure categories and framework; Leadership — view reports. Permissions MUST be enforced per role.

## Integration & Data Constraints

- **ITP as host**: The Skill Matrix is a module within In Time Pro; authentication, authorization, and employee/org data SHOULD be delegated to ITP where applicable.
- **Skill framework ownership**: Who may create or edit categories, subcategories, and skill definitions (e.g. HR/Admin only) MUST be defined and enforced.
- **Data retention and privacy**: Employee skill and certification data MUST be treated as sensitive; retention and access MUST comply with organizational and regulatory policies.
- **Contracts**: Integrations with Project Allocation, Performance Review, and L&D MUST be specified (e.g. APIs or events) so that skill data can be consumed without tight coupling.

## Development Workflow

- **Spec-driven**: Features MUST be specified (e.g. via `/specs/[###-feature-name]/spec.md`) with user scenarios, requirements, and success criteria before implementation planning.
- **Constitution Check**: Plans MUST include a Constitution Check that verifies alignment with these principles; violations MUST be justified or resolved before Phase 0 research and re-checked after Phase 1 design.
- **User story priorities**: Implementation MUST respect prioritized, independently testable user stories (e.g. P1 → P2 → P3) so that each story delivers value and can be validated on its own.

## Governance

- This constitution supersedes ad-hoc practices for the Skill Matrix module; all specs, plans, and tasks MUST align with it.
- **Amendments**: Changes require documentation, version bump (semantic: MAJOR = incompatible principle changes, MINOR = new principle/section or materially expanded guidance, PATCH = clarifications/typos), and update of dependent templates and commands as needed.
- **Compliance**: All PRs and reviews MUST verify that specs, plans, and implementation comply with the principles; violations MUST be flagged and addressed (e.g. via spec/plan change or constitution amendment).
- **Complexity**: Any deviation or added complexity (e.g. new integration, new role) MUST be justified and reflected in the Constitution Check or Complexity Tracking where applicable.

**Version**: 1.2.0 | **Ratified**: 2025-03-12 | **Last Amended**: 2025-03-13
