# Data Model: Skill Matrix Module — Manager Dashboard

**Phase**: 1 — Design & Contracts  
**Branch**: `018-skill-matrix-module`  
**Date**: 2026-03-13

---

## Entity Overview

| Entity | Table | Description |
|--------|-------|-------------|
| `Employee` | `employees` | Platform user who owns a skill profile |
| `SkillCategory` | `skill_categories` | Top-level taxonomy node (e.g., "Engineering") |
| `SkillSubcategory` | `skill_subcategories` | Mid-level taxonomy node (e.g., "Backend Development") |
| `Skill` | `skills` | Leaf taxonomy node (e.g., "C#") |
| `SkillLevel` | *(enum)* | Fixed proficiency levels: Beginner, Intermediate, Advanced, Expert |
| `EmployeeSkill` | `employee_skills` | Association between an employee and a skill with proficiency + validation state |
| `Certification` | `certifications` | Proof document linked to an employee (optionally to a skill) |
| `SkillProgressHistory` | `skill_progress_history` | Immutable audit trail of proficiency level changes |
| `SkillAuditLog` | `skill_audit_logs` | Who/what/when record for all skill data mutations |
| `ProjectSkillRequirement` | `project_skill_requirements` | Required skills (and minimum levels) for a project — used in gap analysis |
| `Manager` | *(view/role)* | An `Employee` with the `Manager` role; has `DirectReports` (other `Employee` rows) |

---

## Entities & Fields

### Employee

```text
Employee
├── Id                  : Guid (PK)
├── EmployeeNumber      : string (unique, indexed)
├── FirstName           : string
├── LastName            : string
├── Email               : string (unique)
├── Department          : string
├── JobTitle            : string
├── ManagerId           : Guid? (FK → Employee.Id, nullable — null for top-level managers)
├── Role                : enum { Employee, Manager, Admin, Leadership }
├── CreatedAt           : DateTimeOffset
└── UpdatedAt           : DateTimeOffset
```

**Notes**: Self-referencing FK (`ManagerId`) models the reporting hierarchy. A manager's team is the set of `Employee` rows where `ManagerId = [managerId]`.

---

### SkillCategory

```text
SkillCategory
├── Id          : Guid (PK)
├── Name        : string (unique, e.g., "Engineering", "Leadership")
├── Description : string?
├── IsActive    : bool
├── CreatedAt   : DateTimeOffset
└── UpdatedAt   : DateTimeOffset
```

---

### SkillSubcategory

```text
SkillSubcategory
├── Id              : Guid (PK)
├── SkillCategoryId : Guid (FK → SkillCategory.Id, indexed)
├── Name            : string (unique within category)
├── Description     : string?
├── IsActive        : bool
├── CreatedAt       : DateTimeOffset
└── UpdatedAt       : DateTimeOffset
```

---

### Skill

```text
Skill
├── Id                  : Guid (PK)
├── SkillSubcategoryId  : Guid (FK → SkillSubcategory.Id, indexed)
├── Name                : string (unique within subcategory)
├── Description         : string?
├── IsActive            : bool
├── CreatedAt           : DateTimeOffset
└── UpdatedAt           : DateTimeOffset
```

**Taxonomy path**: `SkillCategory → SkillSubcategory → Skill` (Constitution Principle I enforced by FK chain).

---

### ProficiencyLevel (Enum)

```csharp
public enum ProficiencyLevel
{
    Beginner      = 1,
    Intermediate  = 2,
    Advanced      = 3,
    Expert        = 4
}
```

Stored as `smallint` in PostgreSQL. Numeric values enable `>=` comparisons in gap analysis queries.

---

### ValidationStatus (Enum)

```csharp
public enum ValidationStatus
{
    Pending          = 0,   // Submitted by employee, awaiting review
    ManagerApproved  = 1,   // Approved by manager
    ManagerRejected  = 2,   // Rejected, employee must revise
    ChangesRequested = 3    // Manager requested evidence revision
}
```

---

### EmployeeSkill

```text
EmployeeSkill
├── Id               : Guid (PK)
├── EmployeeId       : Guid (FK → Employee.Id, indexed)
├── SkillId          : Guid (FK → Skill.Id, indexed)
├── ProficiencyLevel : enum ProficiencyLevel (stored as smallint)
├── ValidationStatus : enum ValidationStatus (stored as smallint)
├── ValidatedByManagerId : Guid? (FK → Employee.Id, nullable — set when ManagerApproved)
├── ValidatedAt      : DateTimeOffset?
├── ProjectsWorked   : string[]  (PostgreSQL text[] — list of project names where skill was used)
├── Notes            : string?
├── CreatedAt        : DateTimeOffset
└── UpdatedAt        : DateTimeOffset

UNIQUE CONSTRAINT: (EmployeeId, SkillId)   -- Constitution Principle XI
```

**Validation rule**: `ValidatedByManagerId` MUST be non-null when `ValidationStatus = ManagerApproved` (Constitution Principle X).

---

### Certification

```text
Certification
├── Id              : Guid (PK)
├── EmployeeId      : Guid (FK → Employee.Id, indexed)
├── SkillId         : Guid? (FK → Skill.Id, nullable — cert may cover multiple skills)
├── Name            : string       (Certification Name)
├── IssuedBy        : string       (Issuing body)
├── IssueDate       : DateOnly
├── ExpiryDate      : DateOnly?    (null = non-expiring)
├── IsExpired       : bool         (computed: ExpiryDate < today, or persisted flag for indexing)
├── FileKey         : string       (object storage key / path, e.g., S3 key or file server path)
├── FileContentType : string       (MIME: application/pdf, image/jpeg, image/png)
├── FileSizeBytes   : long         (max 5MB = 5,242,880 bytes — Constitution Principle V)
├── CreatedAt       : DateTimeOffset
└── UpdatedAt       : DateTimeOffset
```

**Validation rules** (Constitution Principles V, XII):  
- `FileContentType` ∈ { `application/pdf`, `image/jpeg`, `image/png` }  
- `FileSizeBytes` ≤ 5,242,880

---

### SkillProgressHistory

```text
SkillProgressHistory
├── Id               : Guid (PK)
├── EmployeeSkillId  : Guid (FK → EmployeeSkill.Id, indexed)
├── FromLevel        : enum ProficiencyLevel?  (null = initial entry)
├── ToLevel          : enum ProficiencyLevel
├── ChangedByUserId  : Guid (FK → Employee.Id)
├── Reason           : string?
└── ChangedAt        : DateTimeOffset
```

---

### SkillAuditLog

```text
SkillAuditLog
├── Id            : Guid (PK)
├── EntityType    : string    (e.g., "EmployeeSkill", "Certification")
├── EntityId      : Guid
├── Action        : string    (e.g., "Created", "Updated", "Deleted", "Approved", "Rejected")
├── ChangedByUserId : Guid (FK → Employee.Id)
├── OldValues     : jsonb?    (serialized snapshot of changed fields before)
├── NewValues     : jsonb?    (serialized snapshot of changed fields after)
└── ChangedAt     : DateTimeOffset

INDEX: (EntityType, EntityId)
INDEX: (ChangedByUserId)
```

**Constitution Principles VII, XVI**: All mutations to `EmployeeSkill`, `Certification`, `SkillProgressHistory` emit an `SkillAuditLog` record.

---

### ProjectSkillRequirement

```text
ProjectSkillRequirement
├── Id               : Guid (PK)
├── ProjectId        : Guid           (FK → external Project entity or string reference)
├── ProjectName      : string
├── SkillId          : Guid (FK → Skill.Id, indexed)
├── MinimumLevel     : enum ProficiencyLevel
├── HeadcountNeeded  : int            (how many employees with this skill are needed)
├── CreatedAt        : DateTimeOffset
└── UpdatedAt        : DateTimeOffset

UNIQUE CONSTRAINT: (ProjectId, SkillId)
```

---

## Entity Relationships

```text
Employee (1) ─────── (N) EmployeeSkill
Employee (1) ─────── (N) Certification
Employee (1) ─────── (N) Employee          [self-ref: ManagerId — direct reports]
Employee (1) ─────── (N) SkillAuditLog     [ChangedByUserId]

SkillCategory (1) ── (N) SkillSubcategory
SkillSubcategory (1) (N) Skill
Skill (1) ─────────── (N) EmployeeSkill
Skill (1) ─────────── (N) Certification    [optional link]
Skill (1) ─────────── (N) ProjectSkillRequirement

EmployeeSkill (1) ── (N) SkillProgressHistory
```

---

## State Transitions: EmployeeSkill Validation

```
[Employee adds skill]
      │
      ▼
  Pending ──────────────────────────────────────────────┐
      │                                                  │
      │ Manager reviews                                  │
      ├──── Approve ──► ManagerApproved                  │
      ├──── Reject  ──► ManagerRejected                  │
      └──── Request Changes ──► ChangesRequested         │
                                     │                   │
                              Employee revises           │
                                     └──► Pending ───────┘
```

- Only a user with role `Manager` may transition to `ManagerApproved`, `ManagerRejected`, or `ChangesRequested`.  
- `ValidatedByManagerId` and `ValidatedAt` are populated on `ManagerApproved`.

---

## Database Constraints Summary

| Constraint | Enforced By |
|-----------|-------------|
| Unique `(EmployeeId, SkillId)` in `employee_skills` | DB unique index |
| Unique `(ProjectId, SkillId)` in `project_skill_requirements` | DB unique index |
| `FileSizeBytes ≤ 5,242,880` | API validation + DB check constraint |
| `FileContentType` in allowed set | API validation + DB check constraint |
| `ValidatedByManagerId NOT NULL` when `ValidationStatus = 1` | DB check constraint |
| `SkillId ∈ Skill.Id` | FK + EF Core |
| `ProficiencyLevel ∈ {1,2,3,4}` | EF Core enum + DB check constraint |

---

## Indexing Strategy

| Index | Table | Columns | Purpose |
|-------|-------|---------|---------|
| `idx_employee_skills_employee` | `employee_skills` | `employee_id` | Fetch all skills for an employee |
| `idx_employee_skills_skill` | `employee_skills` | `skill_id` | Dashboard aggregations by skill |
| `idx_employee_skills_level` | `employee_skills` | `proficiency_level` | Level breakdown queries |
| `idx_certifications_employee` | `certifications` | `employee_id` | Employee profile cert list |
| `idx_skill_audit_entity` | `skill_audit_logs` | `(entity_type, entity_id)` | Audit trail lookup |
| `idx_psr_project` | `project_skill_requirements` | `project_id` | Gap analysis per project |
| `idx_employees_manager` | `employees` | `manager_id` | Team lookup by manager |
