# Research: Skill Matrix Module — Manager Dashboard

**Phase**: 0 — Outline & Research  
**Branch**: `018-skill-matrix-module`  
**Date**: 2026-03-13

---

## 1. Platform Tech Stack

**Decision**: ASP.NET Core 8 (C#) backend + React 18 + TypeScript 5 frontend  
**Rationale**: Enterprise workforce platforms in the .NET ecosystem are well-suited to ASP.NET Core for its mature RBAC support, EF Core ORM, and OpenAPI tooling. React 18 with TypeScript provides a strongly-typed, component-driven SPA with a rich charting ecosystem.  
**Alternatives considered**:  
- Node.js/Express: Rejected — weaker static typing for large enterprise domain models; ASP.NET Core offers better built-in DI and auth middleware.  
- Angular: Rejected — heavier framework; React has more flexible chart library choices (Recharts, Chart.js).

---

## 2. Database — Relational vs Document

**Decision**: PostgreSQL 16 as the primary relational store  
**Rationale**: The skill matrix domain has well-defined relational structure (employees → skills → categories → certifications). PostgreSQL supports JSON columns for flexible audit payloads, JSONB for fast query, and strong referential integrity guarantees needed for Constitution principles VI, XIV.  
**Alternatives considered**:  
- SQL Server: Valid alternative; PostgreSQL preferred for open-source licensing and cloud-agnostic portability.  
- MongoDB: Rejected — referential integrity for skill taxonomy hierarchy is harder to enforce in a document store; Constitution principle VI requires strong data integrity.

---

## 3. Caching Strategy for Dashboard Aggregations

**Decision**: Redis 7 (StackExchange.Redis) with cache-aside pattern; TTL = 5 minutes for aggregated data  
**Rationale**: Manager Dashboard aggregations (team skill distribution, skill gap analysis) are read-heavy and computationally expensive. Caching aggregated query results in Redis decouples read performance from PostgreSQL query load. Cache keys scoped per `managerId` to isolate team-level data.  
**Cache invalidation trigger**: Any write to `EmployeeSkill` or `Certification` for a team member invalidates the affected manager's cache keys.  
**Alternatives considered**:  
- In-memory caching (IMemoryCache): Rejected — does not scale horizontally across multiple API instances.  
- No caching, materialized views: Considered — PostgreSQL materialized views could work but add schema complexity and require refresh triggers; Redis is simpler to invalidate on writes.

---

## 4. Role-Based Access Control Approach

**Decision**: JWT bearer tokens with role claims; ASP.NET Core `[Authorize(Roles = "...")]` attribute  
**Rationale**: ITP platform uses JWT-based authentication. Roles embedded in token claims (`Employee`, `Manager`, `Admin`, `Leadership`) allow fine-grained controller-level protection with minimal overhead. Constitution principles IV and XIII enforced server-side.  
**Manager Dashboard access**: Role `Manager` required for `/api/manager/*` endpoints. Leadership analytics role (`Leadership`) required for org-wide reports.  
**Alternatives considered**:  
- Policy-based authorization: Can be used as a complement for complex permission combinations (e.g., "own team only"), layered on top of role claims.  
- Resource-based authorization: Considered for "manager can only view their own team" — implemented as service-layer team membership check rather than ASP.NET Core resource handler to keep controllers thin.

---

## 5. Skill Gap Analysis Algorithm

**Decision**: Set-difference approach — compare `ProjectSkillRequirement` against `EmployeeSkill` for assigned employees  
**Rationale**: Gap = required skills not covered by any team member at or above the required proficiency level. Provides actionable output (missing skills, coverage percentage).  
**Algorithm**:
```
For each (projectId, requiredSkillId, requiredLevel) in ProjectSkillRequirements:
  Find all EmployeeSkills where SkillId = requiredSkillId AND Level >= requiredLevel
  If none found → gap identified
  Else → map employee(s) to skill as "covered"
Coverage % = (covered requirements / total requirements) × 100
```
**Alternatives considered**:  
- ML-based skill matching: Overkill for current scope (SC-005 targets 90% precision, achievable with deterministic set logic).  
- Fuzzy matching on skill names: Rejected — taxonomy enforces exact skill IDs; no ambiguous matching needed.

---

## 6. Skill Distribution Calculation

**Decision**: Aggregate `EmployeeSkill` rows by `SkillCategoryId` per manager's team, compute percentage share per category  
**Rationale**: Simple GROUP BY query on `EmployeeSkill` joined to `Skill → SkillSubcategory → SkillCategory`. Cached per manager. Powers the `SkillDistributionChart` pie/donut component.

---

## 7. Skill Level Breakdown Calculation

**Decision**: Count `EmployeeSkill` rows per `ProficiencyLevel` across the manager's team, optionally filtered by skill category  
**Rationale**: Enables the `SkillLevelChart` bar chart showing how many employees are at Beginner / Intermediate / Advanced / Expert per skill or category.

---

## 8. Frontend Chart Library

**Decision**: Recharts (React-native charting library)  
**Rationale**: Recharts is built specifically for React, uses SVG, is highly composable, TypeScript-typed, and well-maintained. Suitable for pie charts (distribution), bar charts (level breakdown), and table components.  
**Alternatives considered**:  
- Chart.js + react-chartjs-2: Valid; slightly more configuration-heavy for TypeScript-typed data structures.  
- D3.js: Too low-level for standard dashboard charts; unnecessarily increases complexity.

---

## 9. State Management / Data Fetching

**Decision**: TanStack Query (React Query) v5 for all server-state; Zustand for minimal local UI state  
**Rationale**: React Query provides cache, background refetch, loading/error states out of the box for REST APIs. No need for Redux for this bounded feature scope.  
**Alternatives considered**:  
- SWR: Similar to React Query; React Query preferred for richer cache invalidation API.  
- Redux Toolkit Query: Heavier boilerplate; not justified for a scoped dashboard feature.

---

## 10. API Design Style

**Decision**: RESTful JSON API with OpenAPI 3.1 specification (Swashbuckle/NSwag for .NET generation)  
**Rationale**: Dashboard is read-heavy with clear resource boundaries. REST is simpler than GraphQL for fixed dashboard queries. OpenAPI spec drives contract tests and frontend type generation.  
**Alternatives considered**:  
- GraphQL: Flexible querying benefit not needed here — dashboard has fixed views with known data shapes.  
- gRPC: Rejected — browser clients require gRPC-Web proxy; REST is simpler for this use case.

---

## Summary of Resolved Unknowns

| Unknown | Resolution |
|---------|-----------|
| Backend technology | ASP.NET Core 8 / C# |
| Frontend technology | React 18 + TypeScript 5 |
| Database | PostgreSQL 16 |
| Caching | Redis 7, cache-aside, TTL 5m, manager-scoped keys |
| Auth/RBAC | JWT bearer + role claims |
| Gap analysis algorithm | Set-difference on ProjectSkillRequirement vs EmployeeSkill |
| Chart library | Recharts |
| State/fetch management | TanStack Query v5 |
| API style | RESTful JSON + OpenAPI 3.1 |
