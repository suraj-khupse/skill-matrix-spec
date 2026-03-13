# Research: Skill Matrix Module

**Feature**: Skill Matrix Module  
**Branch**: main  
**Date**: 2025-03-12

This document resolves Technical Context items marked NEEDS CLARIFICATION and records technology and pattern decisions for the Skill Matrix module within In Time Pro (ITP).

---

## 1. Language/Version and Primary Dependencies

**Decision**: Assume alignment with ITP’s existing backend and frontend stack. Until ITP stack is documented, assume a typical enterprise web stack for planning and contracts.

**Rationale**: The module MUST integrate with ITP (constitution Principle IV). Duplicating or choosing a different language/framework would complicate integration and deployment.

**Assumed stack (to be confirmed with ITP)**:

- **Backend**: e.g. .NET (C#) or Node.js (TypeScript) — REST API, same process or service as ITP.
- **Frontend**: Same UI framework as ITP (e.g. React, Angular, or Blazor) so the Skill Matrix UI is a set of routes/components within ITP.
- **API style**: REST with JSON; auth and identity delegated to ITP (SSO/session).

**Alternatives considered**: Standalone microservice or different UI framework — rejected to avoid integration and deployment overhead unless ITP explicitly uses a micro-frontend or service mesh.

---

## 2. Storage

**Decision**: Relational database for skill framework and employee-skill data. Use the same DB as ITP where possible, with dedicated schema or tables for Skill Matrix entities (Category, SubCategory, Skill, EmployeeSkill, Certification).

**Rationale**: Hierarchical skill model (Category → SubCategory → Skill), relationships (employee–skill, certification–skill), and reporting (aggregations, gap analysis) suit relational model and SQL. Reusing ITP’s DB avoids separate infra and eases joins with employee/org data via foreign keys to ITP identity/org tables.

**Alternatives considered**: Document store — rejected for reporting and relational integrity. Separate DB — rejected unless ITP policy requires it (adds sync and operational cost).

---

## 3. Testing

**Decision**: Three layers — unit (services, domain logic), integration (API + DB, with test DB or mocks), contract (API request/response shape and status codes for consumers). Use the same test runners and patterns as ITP (e.g. xUnit/NUnit for .NET, Jest/Vitest for Node; Postman or OpenAPI-based contract tests).

**Rationale**: Constitution and spec require correct behavior for validation, roles, and integrations; contract tests protect ITP consumers when Skill Matrix API changes.

**Alternatives considered**: Only unit tests — rejected because integration and contract tests are needed for API and DB behavior.

---

## 4. Target Platform

**Decision**: Same as ITP — web browser for users (desktop/mobile responsive if ITP is); server-side on ITP’s host (e.g. Linux/Windows, cloud or on-prem per ITP).

**Rationale**: Module is part of ITP; no separate deployment target.

---

## 5. Performance Goals and Scale/Scope

**Decision**: Define targets so that design and contracts can assume realistic load; exact numbers to be tuned with ITP and ops.

**Assumed targets**:

- **API**: p95 latency &lt; 500 ms for read endpoints (skill list, employee skills, single report); write (add/update skill, validate) &lt; 1 s.
- **Reports**: Skill gap analysis and team dashboard load &lt; 3 s for typical org size; heatmap may be cached or pre-aggregated.
- **Scale**: Support at least 1,000 employees, 500+ skills in framework, 50+ concurrent users during peak (e.g. review cycles). Pagination and filtering for large lists.

**Rationale**: Enables design for pagination, indexing, and optional caching without over-engineering; can be updated when ITP provides baseline metrics.

---

## 6. Integration Patterns with ITP

**Decision**: Document clear contracts for how Skill Matrix consumes and exposes data:

- **Consume from ITP**: Employee identity and org structure (employee id, manager id, org unit) via existing ITP APIs or shared DB views — no local copy of employee/org beyond foreign keys.
- **Expose to ITP**: REST API (or internal SDK) for Project Allocation, Performance Review, and L&D to read employee skills, levels, and (where allowed) validation status. Optionally events (e.g. “skill validated”) for async integration.

**Rationale**: Constitution requires integration with Employee Profile, Project Allocation, Performance Review, L&D; contracts avoid tight coupling and duplication.

---

## 7. Skill Framework Ownership and RBAC

**Decision**: Only HR/Admin (or configured role) can create/update/delete Categories, SubCategories, and Skill definitions. Employees and Managers have read-only access to the framework for selection. Role checks MUST be enforced at API and (where applicable) UI; rely on ITP’s auth and role provider.

**Rationale**: Constitution “Integration & Data Constraints” and FR-008 require defined ownership and role-based access.

---

## Summary: Plan Updates

After this research, the plan’s Technical Context can be updated as follows (exact values once ITP stack is confirmed):

| Field | Resolved value |
|-------|----------------|
| Language/Version | Align with ITP (e.g. C# / .NET 8 or Node 20 LTS) |
| Primary Dependencies | ITP backend framework + ORM; ITP frontend framework |
| Storage | Relational DB (same as ITP); dedicated schema/tables for skill matrix |
| Testing | Unit + integration + contract tests; tooling per ITP |
| Target Platform | Web (browser + server); same as ITP |
| Performance Goals | API p95 &lt; 500 ms read, &lt; 1 s write; reports &lt; 3 s |
| Scale/Scope | 1k+ employees, 500+ skills, 50+ concurrent users; pagination and filtering |

All NEEDS CLARIFICATION items are resolved for planning purposes; implementation MUST confirm with actual ITP stack and ops.
