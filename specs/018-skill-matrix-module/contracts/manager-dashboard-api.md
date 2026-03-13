# API Contracts: Manager Dashboard

**Phase**: 1 — Design & Contracts  
**Branch**: `018-skill-matrix-module`  
**Date**: 2026-03-13  
**Base URL**: `/api/manager`  
**Auth**: JWT Bearer — Role `Manager` required for all endpoints unless noted  
**Content-Type**: `application/json`

---

## Common Types

```typescript
// ProficiencyLevel — numeric value matches DB enum
type ProficiencyLevel = "Beginner" | "Intermediate" | "Advanced" | "Expert";

// ValidationStatus
type ValidationStatus = "Pending" | "ManagerApproved" | "ManagerRejected" | "ChangesRequested";

// Paginated response wrapper (used where large result sets possible)
interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}

// Error response (all 4xx / 5xx)
interface ApiError {
  code: string;      // e.g. "SKILL_NOT_FOUND", "DUPLICATE_SKILL"
  message: string;
  details?: string[];
}
```

---

## Endpoints

---

### GET /api/manager/team-skills

Retrieve all skill entries for the authenticated manager's direct reports.

**Authorization**: Role = `Manager`  
**Query Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | `int` | No | Page number (1-based, default: 1) |
| `pageSize` | `int` | No | Items per page (default: 20, max: 100) |
| `skillCategoryId` | `Guid` | No | Filter by skill category |
| `proficiencyLevel` | `string` | No | Filter by level: Beginner/Intermediate/Advanced/Expert |
| `validationStatus` | `string` | No | Filter by validation status |

**Response 200 OK**:

```json
{
  "items": [
    {
      "employeeId": "uuid",
      "employeeNumber": "EMP-001",
      "employeeName": "Jane Smith",
      "jobTitle": "Senior Developer",
      "department": "Engineering",
      "skillId": "uuid",
      "skillName": "C#",
      "subcategoryName": "Backend Development",
      "categoryName": "Engineering",
      "proficiencyLevel": "Advanced",
      "validationStatus": "ManagerApproved",
      "validatedAt": "2026-01-15T10:00:00Z",
      "projectsWorked": ["Project Alpha", "Project Beta"]
    }
  ],
  "totalCount": 47,
  "page": 1,
  "pageSize": 20
}
```

**Error Responses**:
- `401 Unauthorized` — missing/invalid JWT
- `403 Forbidden` — authenticated user is not a Manager

---

### GET /api/manager/skill-distribution

Aggregate count of skills by category across the manager's team.

**Authorization**: Role = `Manager`  
**Query Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `includeValidatedOnly` | `bool` | No | If true, counts only `ManagerApproved` skills (default: false) |

**Response 200 OK**:

```json
{
  "teamSize": 12,
  "totalSkillEntries": 84,
  "distribution": [
    {
      "categoryId": "uuid",
      "categoryName": "Engineering",
      "skillCount": 42,
      "percentage": 50.0,
      "employeeCount": 10
    },
    {
      "categoryId": "uuid",
      "categoryName": "Leadership",
      "skillCount": 18,
      "percentage": 21.4,
      "employeeCount": 6
    }
  ],
  "generatedAt": "2026-03-13T08:00:00Z",
  "isCachedResult": true
}
```

**Error Responses**:
- `401 Unauthorized`
- `403 Forbidden`

---

### GET /api/manager/skill-level-breakdown

Count of team members at each proficiency level, optionally filtered by category or skill.

**Authorization**: Role = `Manager`  
**Query Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `skillCategoryId` | `Guid` | No | Filter breakdown to a specific category |
| `skillId` | `Guid` | No | Filter breakdown to a specific skill |
| `includeValidatedOnly` | `bool` | No | Count only ManagerApproved entries (default: false) |

**Response 200 OK**:

```json
{
  "filter": {
    "categoryId": null,
    "categoryName": null,
    "skillId": null,
    "skillName": null
  },
  "breakdown": [
    { "level": "Beginner",     "count": 5, "percentage": 14.7 },
    { "level": "Intermediate", "count": 12, "percentage": 35.3 },
    { "level": "Advanced",     "count": 11, "percentage": 32.4 },
    { "level": "Expert",       "count": 6, "percentage": 17.6 }
  ],
  "totalSkillEntries": 34,
  "generatedAt": "2026-03-13T08:00:00Z",
  "isCachedResult": true
}
```

**Error Responses**:
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found` — if specified `skillCategoryId` or `skillId` does not exist

---

### GET /api/manager/skill-gap-analysis

Compare team's available skills against project skill requirements and identify gaps.

**Authorization**: Role = `Manager`  
**Query Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `projectId` | `Guid` | No | Scope analysis to one project; if omitted, returns gaps across all active projects |
| `includeValidatedOnly` | `bool` | No | Only count ManagerApproved skills as coverage (default: true) |

**Response 200 OK**:

```json
{
  "projectId": "uuid-or-null",
  "projectName": "Project Alpha",
  "overallCoveragePercentage": 72.5,
  "totalRequirements": 8,
  "coveredRequirements": 6,
  "gaps": [
    {
      "skillId": "uuid",
      "skillName": "Kubernetes",
      "categoryName": "DevOps",
      "subcategoryName": "Container Orchestration",
      "requiredLevel": "Advanced",
      "requiredHeadcount": 2,
      "availableEmployees": [],
      "shortfall": 2,
      "gapSeverity": "Critical"
    }
  ],
  "coveredSkills": [
    {
      "skillId": "uuid",
      "skillName": "C#",
      "requiredLevel": "Advanced",
      "requiredHeadcount": 3,
      "availableEmployees": [
        { "employeeId": "uuid", "employeeName": "Jane Smith", "proficiencyLevel": "Expert" },
        { "employeeId": "uuid", "employeeName": "John Doe",   "proficiencyLevel": "Advanced" },
        { "employeeId": "uuid", "employeeName": "Alice Brown","proficiencyLevel": "Advanced" }
      ]
    }
  ],
  "generatedAt": "2026-03-13T08:00:00Z",
  "isCachedResult": false
}
```

**`gapSeverity` values**:
- `"Critical"` — zero employees cover the requirement
- `"High"` — headcount shortfall ≥ 50%
- `"Medium"` — headcount shortfall < 50%
- `"Low"` — one employee below required level (partial coverage)

**Error Responses**:
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found` — if specified `projectId` does not exist

---

### GET /api/manager/team-members

List direct reports with summary stats.

**Authorization**: Role = `Manager`

**Response 200 OK**:

```json
{
  "managerId": "uuid",
  "managerName": "Bob Manager",
  "teamSize": 12,
  "members": [
    {
      "employeeId": "uuid",
      "employeeNumber": "EMP-042",
      "fullName": "Jane Smith",
      "jobTitle": "Senior Developer",
      "department": "Engineering",
      "totalSkills": 7,
      "approvedSkills": 5,
      "pendingSkills": 2,
      "totalCertifications": 3,
      "lastProfileUpdated": "2026-02-28T14:00:00Z"
    }
  ]
}
```

---

## Caching Behaviour

| Endpoint | Cache Key Pattern | TTL | Invalidated When |
|----------|------------------|-----|-----------------|
| `GET /skill-distribution` | `manager:{id}:distribution` | 5 min | Any EmployeeSkill write for team member |
| `GET /skill-level-breakdown` | `manager:{id}:level-breakdown` | 5 min | Any EmployeeSkill write for team member |
| `GET /skill-gap-analysis` | `manager:{id}:gap:{projectId}` | 5 min | EmployeeSkill write OR ProjectSkillRequirement change |
| `GET /team-skills` | Not cached (paginated live query) | — | — |
| `GET /team-members` | `manager:{id}:team-members` | 5 min | Employee record change |

---

## Security Requirements

- All endpoints require a valid JWT with a `Manager` role claim.
- Manager may only retrieve data for employees in their own direct report chain (`ManagerId = authenticatedUserId`). Service layer validates team membership before returning data.
- No SQL injection risk: all queries executed via EF Core parameterized queries.
- Sensitive fields (e.g., `EmployeeNumber`, `Email`) are excluded from aggregated responses to minimize data exposure.
