# Data Model: Skill Matrix Module

**Feature**: Skill Matrix Module  
**Branch**: 001-skill-matrix-module  
**Date**: 2025-03-13

Entities and relationships for the Skill Matrix module. Employee and org structure are owned by ITP; this model references them by ID and does not duplicate their attributes.

---

## Entity Overview

| Entity | Purpose |
|--------|---------|
| Category | Top-level skill grouping (e.g. Development, QA) |
| SubCategory | Grouping under a Category (e.g. Frontend, Automation) |
| Skill | Leaf item with definition; belongs to one SubCategory |
| EmployeeSkill | An employee’s proficiency for a skill (level, validation, evidence) |
| Certification | Uploaded artifact linked to employee and optionally to a skill; approval state |

**External reference**: **Employee** (and org/manager) — provided by ITP; Skill Matrix stores only `employee_id` (or equivalent) as foreign key.

---

## 1. Category

Top-level grouping in the skill framework.

| Attribute | Type | Constraints |
|-----------|------|-------------|
| id | PK | Unique identifier |
| name | string | Required, unique (e.g. "Development", "QA") |
| description | string | Optional |
| display_order | int | Optional; for UI ordering |
| created_at, updated_at | timestamp | Audit |
| created_by | FK / ref | Optional; who created (e.g. admin user id from ITP) |

**Rules**: Only HR/Admin (or configured role) can create/update/delete. No duplicate names.

---

## 2. SubCategory

Grouping under a Category.

| Attribute | Type | Constraints |
|-----------|------|-------------|
| id | PK | Unique identifier |
| category_id | FK → Category | Required |
| name | string | Required; unique within category (e.g. "Frontend", "Automation") |
| description | string | Optional |
| display_order | int | Optional |
| created_at, updated_at | timestamp | Audit |

**Rules**: Same ownership as Category. One Category has many SubCategories.

---

## 3. Skill

Leaf item in the framework with a definition.

| Attribute | Type | Constraints |
|-----------|------|-------------|
| id | PK | Unique identifier |
| sub_category_id | FK → SubCategory | Required |
| name | string | Required (e.g. "React", "Selenium") |
| definition | string | Required; clear description of the skill |
| display_order | int | Optional |
| is_active | boolean | Default true; false = deprecated, hidden from new selection |
| created_at, updated_at | timestamp | Audit |

**Rules**: Same ownership as framework. One SubCategory has many Skills. Deprecated skills (is_active = false) may be retained for historical EmployeeSkill links.

---

## 4. Proficiency Level (value object / enum)

Not a separate table; used in EmployeeSkill and in API.

| Value | Meaning |
|-------|---------|
| Beginner | Basic understanding; simple tasks with guidance |
| Intermediate | Work independently on routine tasks |
| Advanced | Experienced; handles complex situations; can guide others |
| Expert | Subject matter authority; drives standards; trains others |

Stored as enum or string; MUST be consistent across the system (constitution Principle I).

---

## 5. EmployeeSkill

An employee’s proficiency for a single skill. One row per (employee, skill); level and validation can be updated over time (audit/history optional but recommended).

| Attribute | Type | Constraints |
|-----------|------|-------------|
| id | PK | Unique identifier |
| employee_id | FK → ITP Employee | Required; reference only, no copy of employee data |
| skill_id | FK → Skill | Required |
| level | enum | Beginner \| Intermediate \| Advanced \| Expert |
| validation_method | enum | SelfAssessment \| ManagerValidation \| PeerValidation \| SystemGenerated |
| validated_by_id | FK / ref | Optional; ITP user/employee id of validator (null if self-only) |
| validated_at | timestamp | Optional |
| notes | string | Optional (e.g. manager comment) |
| created_at, updated_at | timestamp | Audit |

**Rules**: Employee can create/update their own row (level, self-assessment); manager or peer validation updates validation_method, validated_by_id, validated_at. System MUST record who validated and by which method (constitution Principle II).

**Uniqueness**: One (employee_id, skill_id) per current record; if history is kept, use effective_from/effective_to or a separate history table.

---

## 6. Certification

Uploaded artifact linked to an employee; optionally linked to a skill. Used as evidence for validation.

| Attribute | Type | Constraints |
|-----------|------|-------------|
| id | PK | Unique identifier |
| employee_id | FK → ITP Employee | Required |
| skill_id | FK → Skill | Optional; null = general certification |
| name | string | Required (e.g. "AWS Certified Developer") |
| issuer | string | Optional |
| issued_date | date | Optional |
| file_ref | string | Required; reference to stored file (URL or storage key) |
| approval_status | enum | Pending \| Approved \| Rejected |
| approved_by_id | FK / ref | Optional; ITP user id of approver (e.g. manager) |
| approved_at | timestamp | Optional |
| created_at, updated_at | timestamp | Audit |

**Rules**: Employee uploads; manager (or configured role) approves/rejects. Certification file: PDF, JPG, PNG; max 5MB. Approval can drive or confirm skill level.

---

## Relationships (ER summary)

```
Category 1 ──* SubCategory 1 ──* Skill
                                      │
Employee (ITP) 1 ──* EmployeeSkill *── 1 Skill
                │
                └──* Certification *──? Skill
```

- Employee is external (ITP); only employee_id is stored.
- Category → SubCategory → Skill form the framework hierarchy.
- EmployeeSkill links Employee to Skill with level and validation metadata.
- Certification links Employee to optional Skill and has approval state.

---

## Validation Rules (from spec and constitution)

1. **Structured hierarchy**: Skills only exist under SubCategory → Category; levels are from the standard enum.
2. **Multi-source validation**: Every EmployeeSkill has validation_method; if validated by someone else, validated_by_id and validated_at must be set.
3. **Role-based**: Create/update of framework (Category, SubCategory, Skill) restricted to HR/Admin; EmployeeSkill and Certification create/update per role (employee vs manager) enforced at API/service layer.
4. **No duplication of identity/org**: Use only employee_id and (if needed) user_id from ITP; no local copy of employee name, org, or manager beyond what is needed for display (or fetch on demand from ITP).
5. **Data integrity**: Certification file size ≤ 5MB; formats PDF, JPG, PNG only. No duplicate (employee_id, skill_id) for EmployeeSkill.

---

## State Transitions

**Certification approval_status**: Pending → Approved | Rejected. Optional: Rejected → Pending (resubmit).

**Skill (framework)**: is_active true ↔ false (soft delete / deprecation). When set to false, existing EmployeeSkill rows remain; new selections hide the skill.

No formal state machine required for EmployeeSkill; updates overwrite level and validation fields with audit timestamps.
