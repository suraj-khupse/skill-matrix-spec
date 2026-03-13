# Implementation Plan: Skill Matrix Module — Manager Dashboard

**Branch**: `018-skill-matrix-module` | **Date**: 2026-03-13 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/018-skill-matrix-module/spec.md`

**Note**: This plan covers the Manager Dashboard feature of the Skill Matrix Module in the In Time Pro (ITP) platform.

## Summary

Build a Manager Dashboard within the Skill Matrix Module that enables managers to analyze team skill distribution, perform skill gap analysis, and support decisions around project allocation, training planning, and workforce development. The dashboard is backed by aggregated skill data served through dedicated REST API endpoints, with Redis caching for performance, and rendered as a React + TypeScript SPA consuming a .NET 8 Web API backend with PostgreSQL storage.

## Technical Context

**Language/Version**: C# / .NET 8 (backend), TypeScript 5 / React 18 (frontend)  
**Primary Dependencies**: ASP.NET Core 8, Entity Framework Core 8, Redis (StackExchange.Redis), React 18, Recharts / Chart.js, React Query (TanStack Query v5)  
**Storage**: PostgreSQL 16 (primary relational store), Redis 7 (aggregated dashboard cache)  
**Testing**: xUnit + Moq (backend unit/integration), Vitest + React Testing Library (frontend), Playwright (E2E)  
**Target Platform**: Linux server (containerized via Docker / Kubernetes), modern browser (Chrome 120+, Edge 120+, Firefox 121+)  
**Project Type**: Web application (REST API backend + React SPA frontend)  
**Performance Goals**: Dashboard API responses ≤ 500ms p95 (cache hit ≤ 100ms); 1000 concurrent users without degradation (SC-004); analytics dashboards load in ≤ 10 seconds (SC-003)  
**Constraints**: Role-based access enforced server-side; file uploads ≤ 5MB (PDF/JPG/PNG); de-duplicated skill entries; manager approval required before skill is marked Approved; audit log for all skill changes  
**Scale/Scope**: ≤ 1000 concurrent users; ~5–10 dashboard API endpoints; 5 primary React dashboard components; 7 core database entities

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Skill taxonomy follows category → subcategory → skill | ✅ PASS | `SkillCategory → SkillSubcategory → Skill` enforced at DB level and API validation |
| II. Standardized proficiency framework | ✅ PASS | Fixed enum: `Beginner, Intermediate, Advanced, Expert` — no free-text allowed |
| III. Data validation rules | ✅ PASS | Server-side validation on all write endpoints; EF Core model constraints |
| IV. Role-based access control | ✅ PASS | Manager-only endpoints protected via `[Authorize(Role="Manager")]`; Leadership analytics role-gated |
| V. Certification upload constraints | ✅ PASS | File type (PDF/JPG/PNG) and 5MB size limit enforced at API boundary |
| VI. Data integrity requirements | ✅ PASS | FK constraints, unique index on `(EmployeeId, SkillId)`, referential integrity in EF |
| VII. Auditability requirements | ✅ PASS | `SkillAuditLog` entity records who/what/when for all skill changes |
| VIII. System security expectations | ✅ PASS | JWT auth, HTTPS, RBAC, parameterized queries via EF Core (no raw SQL injection risk) |
| IX. Skill level standardization | ✅ PASS | Same `ProficiencyLevel` enum used across all entities and APIs |
| X. Mandatory manager validation for approved skills | ✅ PASS | `ValidationStatus.ManagerApproved` writable only via Manager-role endpoint |
| XI. No duplicate skill entries | ✅ PASS | Unique constraint `(EmployeeId, SkillId)`; API returns 409 Conflict on duplicate |
| XII. Certification proof requirement | ✅ PASS | Certification upload is required; file reference stored before record saved |
| XIII. Role-based permissions | ✅ PASS | Employee / Manager / Admin / Leadership roles enforced at controller level |
| XIV. Data consistency across services | ✅ PASS | Single PostgreSQL source of truth; cache invalidated on skill data writes |
| XV. Compliance with company security standards | ✅ PASS | JWT/OAuth2, encrypted at rest, TLS in transit |
| XVI. Audit logs for skill changes | ✅ PASS | `SkillAuditLog` table captures all CRUD events on `EmployeeSkill` |

**Gate result: ALL PASS — Phase 0 may proceed.**

## Project Structure

### Documentation (this feature)

```text
specs/018-skill-matrix-module/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   └── manager-dashboard-api.md
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── ITP.SkillMatrix.Domain/
│   │   ├── Entities/          # Employee, Skill, SkillCategory, EmployeeSkill, Certification, SkillAuditLog
│   │   └── Enums/             # ProficiencyLevel, ValidationStatus
│   ├── ITP.SkillMatrix.Application/
│   │   ├── Services/          # TeamSkillAggregationService, SkillGapAnalysisService, SkillDistributionService
│   │   ├── DTOs/              # Request/response DTOs for all dashboard API endpoints
│   │   └── Interfaces/        # ITeamSkillRepository, ISkillCacheService
│   ├── ITP.SkillMatrix.Infrastructure/
│   │   ├── Persistence/       # EF Core DbContext, migrations, repository implementations
│   │   └── Caching/           # RedisCacheService wrapping StackExchange.Redis
│   └── ITP.SkillMatrix.API/
│       ├── Controllers/       # ManagerDashboardController, EmployeeSkillController
│       └── Middleware/        # RoleAuthorizationMiddleware
└── tests/
    ├── unit/                  # xUnit unit tests for services and domain logic
    ├── integration/           # EF Core in-memory / Testcontainers PostgreSQL tests
    └── contract/              # API contract tests (matching OpenAPI spec)

frontend/
├── src/
│   ├── pages/
│   │   └── ManagerDashboard/      # ManagerDashboardPage.tsx
│   ├── components/
│   │   ├── SkillDistributionChart.tsx
│   │   ├── SkillLevelChart.tsx
│   │   ├── SkillGapAnalysisPanel.tsx
│   │   └── TeamSkillTable.tsx
│   ├── services/
│   │   └── managerDashboardApi.ts # React Query hooks + Axios API calls
│   └── types/
│       └── skillMatrix.ts         # TypeScript interfaces for all API response types
└── tests/
    ├── unit/                  # Vitest component unit tests
    └── e2e/                   # Playwright E2E tests
```

**Structure Decision**: Web application (Option 2) — separate `backend/` (ASP.NET Core) and `frontend/` (React + TypeScript) directories. Manager Dashboard sits within the broader Skill Matrix module; backend follows Clean Architecture layers (Domain → Application → Infrastructure → API).

## Complexity Tracking

> No constitution violations. This section is intentionally blank.
