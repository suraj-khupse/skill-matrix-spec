# Skill Management Module — Implementation Plan

**Module**: Skill Management (Skill Matrix)  
**Platform**: In Time Pro (ITP)  
**Date**: 2025-03-13  
**Status**: Planning

This document is the product and system design plan for the Skill Management module integrated into In Time Pro (ITP). It aligns with the feature specification (`specs/001-skill-matrix-module/spec.md`) and the project constitution (`.specify/memory/constitution.md`).

---

## 1. Module Overview

The **Skill Management** module (also referred to as the Skill Matrix) provides a centralized way to track employee skills across the organization within In Time Pro (ITP). It enables:

- **Structured skill capture**: Employees maintain their competencies using a shared taxonomy (categories, subcategories, and skill definitions).
- **Proficiency tracking**: Skill levels (Beginner through Expert) are recorded and can be validated by managers or supported by certifications and project experience.
- **Organization-wide visibility**: Managers and leadership can see skill distribution, gaps, and capability coverage to support staffing, hiring, and learning & development (L&D) decisions.

The module does not replace existing ITP capabilities; it extends ITP with skill-specific data and workflows while reusing employee identity, org structure, and authentication from ITP.

---

## 2. Problem Statement

Today, employee skills are **not tracked in a structured way** in ITP. This leads to:

- **Low workforce visibility**: No single view of who has which skills or at what level.
- **Inefficient project staffing**: Managers and staffing functions cannot easily match project needs to available capabilities.
- **Weak capability planning**: Skill gaps and surpluses are not systematically identified for hiring or L&D.
- **Inconsistent development tracking**: Employee growth in skills and certifications is not captured in one place.

The lack of a central skill framework and proficiency data makes it difficult to make data-driven decisions for allocation, development, and strategy.

---

## 3. Solution Overview

The Skill Matrix module solves this by providing a **centralized skill tracking system** that:

1. **Defines a single skill framework** (categories, subcategories, skills, definitions) managed by HR/Admin and used organization-wide.
2. **Lets employees add and update their skills** from that framework, set proficiency levels, and attach certifications.
3. **Enables manager validation** so that self-assessed skills can be approved or adjusted, increasing trust in the data.
4. **Exposes reporting and insights** (gap analysis, team distribution, heatmaps, project matching) so that staffing and L&D can act on the data.
5. **Integrates with ITP** so that employee and org data are not duplicated and skill data can be consumed by Project Allocation, Performance Review, and L&D where needed.

All design and implementation MUST align with the project constitution (structured hierarchy, multi-source validation, role-based access, ITP integration, measurable outcomes).

---

## 4. Skill Structure

Skills are organized in a **strict hierarchy**. Every skill belongs to one subcategory; every subcategory belongs to one category.

| Level | Description | Examples |
|-------|-------------|----------|
| **Skill Category** | Top-level domain | Development, QA, Cloud, Communication |
| **Sub Category** | Area within a category | Frontend, Backend, Database, Automation |
| **Skill Name** | Concrete technology or capability | React, NodeJS, SQL, AWS, Selenium |
| **Skill Definition** | Clear description of what the skill means and how it is applied | Short text for consistency and reporting |

**Example path**: Development → Frontend → React (with a definition describing React as a front-end library and its typical use).

- The framework is **organization-wide** and maintained by HR/Admin.
- Employees **select from the framework** when adding skills; they do not create new skill names.
- The framework can support **display order** and **active/deprecated** flags so that obsolete skills can be hidden from new selection while keeping historical data.

---

## 5. Skill Proficiency Framework

Skill levels are **standardized** so that ratings are comparable across people and teams. Only the following four levels are valid:

| Level | Description |
|-------|-------------|
| **Beginner** | Basic understanding; can perform simple tasks with guidance; limited independent application. |
| **Intermediate** | Can work independently on routine tasks; applies the skill in known contexts; may need support for complex or novel situations. |
| **Advanced** | Experienced across multiple projects; handles complex and novel situations; can guide others in routine use. |
| **Expert** | Subject matter authority; drives standards, design, or strategy; trains or mentors others; recognized by peers or leadership. |

These criteria MUST be visible (e.g. in UI or help) so that employees and managers assess consistently. The same scale applies to all skills in the framework.

---

## 6. Core Features

The main features of the module are:

| Feature | Description |
|---------|-------------|
| **Add skills** | Employee selects category → subcategory → skill from the framework and sets proficiency level (and optionally projects worked or certification). |
| **Update skill levels** | Employee or manager can change proficiency over time; history may be retained for progress visibility. |
| **Upload certifications** | Employee uploads a certificate document (PDF/JPG/PNG, within size limit), links it to a skill, and submits for approval. |
| **Manager validation** | Manager approves or rejects employee self-assessed skills and certification uploads; system records approver and timestamp. |
| **Skill progress tracking** | Employee sees current skills, levels, certification status, and (where supported) a timeline of changes. |

Duplicate skill entries (same employee and skill) are not allowed. Certifications must include a valid document; manager approval must be an explicit action (not implied).

---

## 7. User Roles

Roles and permissions are enforced by the module and MUST align with ITP identity and org structure.

| Role | Permissions |
|------|-------------|
| **Employee** | Add/update own skills; set proficiency; upload certifications; view own skill profile and progress. |
| **Manager** | All Employee permissions for own profile; validate/approve direct reports’ skills and certifications; view team skill distribution and run gap analysis for their team. |
| **HR/Admin** | Manage skill categories, subcategories, and skill definitions; manage permissions; access reporting within configured scope. |
| **Leadership** | View organization-wide reports, skill heatmaps, gap analysis, and capability summaries (no framework editing). |

Access to data and actions MUST be scoped by role; the system MUST NOT expose data or actions beyond what each role is permitted to do.

---

## 8. Workflow

End-to-end flow for updating skills and making data available for reports:

1. **Employee adds or updates skill**  
   Employee opens Skill Matrix / My Skill Profile, selects category → subcategory → skill, sets level, optionally attaches certification or project count, and submits.

2. **System validates and stores**  
   System checks for duplicates, valid taxonomy, and level in range; saves the skill to the employee profile. Optional: notifies manager of pending validation.

3. **Manager reviews**  
   Manager sees pending validations (new or changed skills, certification uploads) for direct reports.

4. **Manager approves or rejects**  
   Manager approves or rejects; optionally adjusts level or adds comment. System records approver, timestamp, and outcome.

5. **Skill approved**  
   Skill (and certification if linked) is marked as validated. Validation method and validator are stored for audit.

6. **Data available in reports**  
   Updated skill and validation status feed into team capability reports, skill gap analysis, organization heatmap, and project skill matching for authorized roles.

---

## 9. Data Model

Main entities and their relationships are described below. Employee and org structure are owned by ITP; the Skill Matrix stores only references (e.g. `employee_id`).

| Entity | Purpose |
|--------|---------|
| **SkillCategory** | Top-level grouping (e.g. Development, QA). Attributes: id, name, description, display_order, audit fields. |
| **SkillSubCategory** | Grouping under a category (e.g. Frontend, Backend). Attributes: id, category_id, name, description, display_order, audit fields. |
| **Skill** | Leaf in the framework with name and definition. Attributes: id, sub_category_id, name, definition, display_order, is_active, audit fields. |
| **EmployeeSkill** | An employee’s proficiency for a skill. Attributes: id, employee_id (FK to ITP), skill_id, level (Beginner|Intermediate|Advanced|Expert), validation_method, validated_by_id, validated_at, notes, audit fields. One current record per (employee, skill). |
| **Certification** | Uploaded document linked to employee and optionally to a skill. Attributes: id, employee_id, skill_id (optional), name, issuer, issued_date, file_ref, approval_status (Pending|Approved|Rejected), approved_by_id, approved_at, audit fields. |

**Relationships**:

- **SkillCategory** 1 → * **SkillSubCategory**  
- **SkillSubCategory** 1 → * **Skill**  
- **Employee** (ITP) 1 → * **EmployeeSkill** * ← 1 **Skill**  
- **Employee** (ITP) 1 → * **Certification** * → ? **Skill**

Validation rules: (1) Every skill belongs to one subcategory and one category. (2) Proficiency level is from the standard four-level enum. (3) Manager approval requires explicit manager action and is recorded. (4) Certification requires a valid document (file); format and size limits enforced. (5) No duplicate (employee, skill) for current EmployeeSkill.

---

## 10. Reporting and Insights

Analytics features that consume skill and validation data:

| Feature | Description |
|---------|-------------|
| **Skill gap analysis** | Compare required skills (e.g. for a project or team) vs. available skills; highlight shortages and surpluses. |
| **Team skill distribution** | Show skill coverage, levels, and validation status by team or org unit (charts and tables). |
| **Organization skill heatmap** | Visualize coverage and density of skills across the organization (e.g. by category, subcategory, or geography). |
| **Project skill matching** | Match project skill requirements to employees (or teams) by skill and level to support staffing decisions. |

Reports MUST respect role-based access (e.g. managers see their teams; leadership sees org-wide). Data MUST be derived from the same skill framework and proficiency scale for consistency.

---

## 11. Integration

The module integrates with existing ITP modules as follows:

| ITP Module | Integration |
|------------|-------------|
| **Employee Profiles** | Use employee identity and org/manager from ITP; link skill profile to the same employee record; single sign-on and role context from ITP. |
| **Project Allocation** | Consume or expose skill data so staffing can consider skills and levels; avoid duplicating project or assignment data. |
| **Performance Reviews** | Optionally feed skill progression or gap data into review context; no mandatory two-way link in initial scope. |
| **Learning & Development** | Use skill gap and capability data to inform L&D; optionally link learning outcomes or certifications back to skill levels. |

Integration MUST be specified via contracts (APIs or events). The Skill Matrix MUST NOT duplicate employee or org structure; it stores only references (e.g. employee_id) and skill-specific data.

---

## 12. Notifications

Configurable notifications (exact channels—e.g. in-app, email—are implementation-defined):

| Alert | Trigger | Typical Recipient |
|-------|---------|-------------------|
| **Skill update reminders** | Periodic (e.g. quarterly) or when profile is stale | Employee |
| **Manager approval requests** | Employee submits skill or certification for validation | Manager |
| **Certification expiry alerts** | Certification has expiry date and is nearing or past | Employee, optionally Manager |
| **Skill gap alerts** | A defined gap (e.g. team or project) is detected or exceeds threshold | Manager, Leadership (as configured) |

Notification content MUST be role-appropriate and MUST NOT expose data beyond the recipient’s permissions. Opt-out or frequency settings SHOULD be available where applicable.

---

## References

- **Feature specification**: `specs/001-skill-matrix-module/spec.md`
- **Constitution**: `.specify/memory/constitution.md`
- **Data model (detailed)**: `specs/001-skill-matrix-module/data-model.md` (or `specs/main/data-model.md`)
- **API contracts**: `specs/001-skill-matrix-module/contracts/` (or `specs/main/contracts/`)
- **Implementation plan (technical)**: `specs/001-skill-matrix-module/plan.md`
