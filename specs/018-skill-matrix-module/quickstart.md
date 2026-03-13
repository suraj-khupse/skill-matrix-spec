# Quickstart: Skill Matrix Module — Manager Dashboard

**Phase**: 1 — Design & Contracts  
**Branch**: `018-skill-matrix-module`  
**Date**: 2026-03-13

---

## Overview

The Manager Dashboard is part of the Skill Matrix Module in the In Time Pro (ITP) platform. It gives managers a real-time view of their team's skills, proficiency distribution, and skill gaps against project requirements.

### System Architecture

```
Browser (React SPA)
   │
   │  HTTPS/REST  JWT Bearer
   ▼
API Gateway / Load Balancer
   │
   ▼
ITP.SkillMatrix.API  (ASP.NET Core 8)
   │            │
   │            └──► Redis 7  (aggregated dashboard cache)
   │
   ▼
ITP.SkillMatrix.Application  (services, DTOs)
   │
   ▼
ITP.SkillMatrix.Infrastructure  (EF Core 8 + PostgreSQL 16)
```

**Key interactions**:
1. Manager opens dashboard → SPA fires parallel requests for team skills, distribution, and level breakdown.
2. API checks Redis cache per manager ID; on hit, returns cached aggregation ≤ 100ms.
3. On cache miss, queries PostgreSQL, builds aggregation, stores in Redis with 5-minute TTL.
4. Any write to `EmployeeSkill` (approval, new skill) triggers cache invalidation for that manager's keys.

---

## Backend Services

### TeamSkillAggregationService

Responsibility: Retrieve all `EmployeeSkill` records for a manager's direct report chain and return them as a flat, paged collection.

```csharp
public interface ITeamSkillAggregationService
{
    Task<PaginatedResult<TeamSkillDto>> GetTeamSkillsAsync(
        Guid managerId,
        TeamSkillFilter filter,
        PaginationOptions pagination,
        CancellationToken ct);
}
```

**Logic**:
1. Look up `Employee` rows where `ManagerId = managerId`.
2. Fetch `EmployeeSkill` JOIN `Skill → SkillSubcategory → SkillCategory` for those employees.
3. Apply optional filters (category, level, status).
4. Project to `TeamSkillDto` and paginate.

---

### SkillDistributionService

Responsibility: Group team skills by `SkillCategory` and compute percentage share.

```csharp
public interface ISkillDistributionService
{
    Task<SkillDistributionResponse> GetDistributionAsync(
        Guid managerId,
        bool includeValidatedOnly,
        CancellationToken ct);
}
```

**Logic**:
1. Check Redis key `manager:{managerId}:distribution`.
2. On miss: GROUP BY `SkillCategoryId`, count skills and distinct employees per category, compute percentages.
3. Store result in Redis TTL 5 min.
4. Return result.

---

### SkillLevelBreakdownService

Responsibility: Count team employees per `ProficiencyLevel`, optionally filtered by category or skill.

```csharp
public interface ISkillLevelBreakdownService
{
    Task<SkillLevelBreakdownResponse> GetBreakdownAsync(
        Guid managerId,
        Guid? skillCategoryId,
        Guid? skillId,
        bool includeValidatedOnly,
        CancellationToken ct);
}
```

**Logic**:
1. Build filtered `EmployeeSkill` query for team members.
2. GROUP BY `ProficiencyLevel`, count rows, compute percentage of total.
3. Cache result with key `manager:{managerId}:level-breakdown`.

---

### SkillGapAnalysisService

Responsibility: Compare `ProjectSkillRequirement` against available team `EmployeeSkill` data and identify gaps.

```csharp
public interface ISkillGapAnalysisService
{
    Task<SkillGapAnalysisResponse> GetGapAnalysisAsync(
        Guid managerId,
        Guid? projectId,
        bool includeValidatedOnly,
        CancellationToken ct);
}
```

**Algorithm** (see also `research.md §5`):
```
For each ProjectSkillRequirement (filtered by projectId if provided):
  teamCoverage = EmployeeSkills
    WHERE EmployeeId IN team
    AND SkillId = Requirement.SkillId
    AND ProficiencyLevel >= Requirement.MinimumLevel
    AND (includeValidatedOnly → ValidationStatus = ManagerApproved)

  shortfall = Requirement.HeadcountNeeded - teamCoverage.Count
  if shortfall > 0 → gap
    severity = Critical | High | Medium | Low (see contracts)

overallCoverage% = coveredRequirements / totalRequirements × 100
```

---

## Frontend Components

### ManagerDashboardPage (`pages/ManagerDashboard/ManagerDashboardPage.tsx`)

**Role**: Container/page component. Orchestrates data fetching and composes sub-components.

**Data fetching** (TanStack Query):
```typescript
const { data: distribution } = useQuery({
  queryKey: ['manager', 'skill-distribution'],
  queryFn: () => managerDashboardApi.getSkillDistribution(),
});
const { data: levelBreakdown } = useQuery({
  queryKey: ['manager', 'skill-level-breakdown'],
  queryFn: () => managerDashboardApi.getSkillLevelBreakdown(),
});
const { data: gapAnalysis } = useQuery({
  queryKey: ['manager', 'skill-gap-analysis'],
  queryFn: () => managerDashboardApi.getSkillGapAnalysis(),
});
```

**Layout**:
```
┌──────────────────────────────────────────────────────┐
│  Manager Dashboard                    [Team: 12 members]│
├────────────────┬─────────────────────────────────────┤
│ SkillDistrib-  │  SkillLevelChart                    │
│ utionChart     │  (bar: Beginner/Intermediate/…)     │
│ (donut)        │                                     │
├────────────────┴─────────────────────────────────────┤
│  SkillGapAnalysisPanel                               │
│  (project selector + gap table)                      │
├──────────────────────────────────────────────────────┤
│  TeamSkillTable (paginated, filterable)              │
└──────────────────────────────────────────────────────┘
```

---

### SkillDistributionChart (`components/SkillDistributionChart.tsx`)

**Input props**:
```typescript
interface SkillDistributionChartProps {
  distribution: SkillDistributionItem[];
  totalSkillEntries: number;
  isLoading: boolean;
}
```

**Renders**: Recharts `PieChart` (donut) with category labels and percentage tooltips.

---

### SkillLevelChart (`components/SkillLevelChart.tsx`)

**Input props**:
```typescript
interface SkillLevelChartProps {
  breakdown: LevelBreakdownItem[];  // [{level, count, percentage}]
  filterLabel?: string;             // e.g., "Engineering > Backend Development"
  isLoading: boolean;
}
```

**Renders**: Recharts `BarChart` (horizontal) showing headcount per proficiency level. Color-coded: Beginner=blue, Intermediate=teal, Advanced=orange, Expert=green.

---

### SkillGapAnalysisPanel (`components/SkillGapAnalysisPanel.tsx`)

**Input props**:
```typescript
interface SkillGapAnalysisPanelProps {
  projects: { id: string; name: string }[];
  selectedProjectId: string | null;
  onProjectChange: (id: string | null) => void;
  gapAnalysis: SkillGapAnalysisResponse | undefined;
  isLoading: boolean;
}
```

**Renders**:
- Project selector dropdown
- Coverage progress bar (`overallCoveragePercentage`)
- Gaps table: Skill | Required Level | Required Headcount | Available | Shortfall | Severity badge
- Covered skills collapsed section

---

### TeamSkillTable (`components/TeamSkillTable.tsx`)

**Input props**:
```typescript
interface TeamSkillTableProps {
  items: TeamSkillItem[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onFilterChange: (filters: TeamSkillFilter) => void;
  isLoading: boolean;
}
```

**Renders**: Paginated data table with columns: Employee | Skill | Category | Level (badge) | Status (badge) | Last Updated. Filter bar: category dropdown, level multi-select, status multi-select.

---

## Reporting Logic Summary

### Skill Category Distribution
```
distribution[category] = {
  skillCount: COUNT(EmployeeSkill WHERE employee.managerId = :id AND skill.categoryId = category)
  percentage: skillCount / totalSkillEntries * 100
  employeeCount: COUNT(DISTINCT EmployeeSkill.employeeId WHERE same filter)
}
```

### Skill Level Breakdown
```
breakdown[level] = {
  count: COUNT(EmployeeSkill WHERE level = :level AND employeeId IN team)
  percentage: count / SUM(all breakdown counts) * 100
}
```

### Skill Gap Analysis
```
FOR EACH requirement IN ProjectSkillRequirements:
  covered = [e IN team | e.hasSkill(requirement.skillId, minLevel=requirement.minimumLevel)]
  shortfall = max(0, requirement.headcountNeeded - len(covered))
  IF shortfall > 0: add to gaps
  ELSE: add to coveredSkills

overallCoverage = (requirementsWithNoGap / totalRequirements) * 100
```

---

## Performance Considerations

### Caching
- Redis cache-aside per manager ID; TTL = 5 minutes for aggregated endpoints.
- Cache keys namespaced: `itp:skill-matrix:manager:{uuid}:{endpoint}`.
- Cache invalidation: Any `EmployeeSkill` write for a team member publishes a `team-skill-updated:{managerId}` event; a background service subscribes and invalidates affected keys.

### Database Query Optimisation
- Indexes on `employee_skills(employee_id)`, `employee_skills(skill_id)`, `employees(manager_id)` (see `data-model.md`).
- Distribution and level-breakdown queries use single GROUP BY aggregation — no N+1 queries.
- Gap analysis uses a single JOIN query: `ProjectSkillRequirement LEFT JOIN EmployeeSkill ON skill match AND employee IN team`.
- Team-skills paginated query uses `OFFSET / LIMIT` with total count from `COUNT(*)` window function to avoid double query.

### Frontend Performance
- React Query caches API responses for 5 minutes client-side; dashboard re-renders only on stale data.
- Charts rendered server-side for initial page load using Suspense + lazy loading for below-fold components.
- `TeamSkillTable` virtualised for large teams (> 50 members) using `react-virtual`.

---

## Local Development Setup

### Prerequisites
- .NET 8 SDK
- Node.js 20+
- Docker Desktop (for PostgreSQL + Redis)

### 1. Start infrastructure

```bash
docker compose up -d postgres redis
```

```yaml
# docker-compose.yml (excerpt)
services:
  postgres:
    image: postgres:16
    environment:
      POSTGRES_DB: itp_skill_matrix
      POSTGRES_USER: itp_dev
      POSTGRES_PASSWORD: itp_dev_secret
    ports: ["5432:5432"]
  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]
```

### 2. Backend

```bash
cd backend
dotnet restore
dotnet ef database update --project src/ITP.SkillMatrix.Infrastructure
dotnet run --project src/ITP.SkillMatrix.API
# API available at https://localhost:5001
# Swagger UI at https://localhost:5001/swagger
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
# SPA available at http://localhost:5173
```

### 4. Running tests

```bash
# Backend
cd backend && dotnet test

# Frontend unit
cd frontend && npm run test

# E2E (requires running backend + frontend)
cd frontend && npx playwright test
```
