# Research: Skill Matrix Module (Phase 0)

**Feature**: Skill Matrix Module  
**Branch**: 001-skill-matrix-module  
**Date**: 2025-03-13

Consolidated findings for technical context and NEEDS CLARIFICATION resolution.

---

## Technology alignment with ITP

**Decision**: Language, framework, storage, and testing for the Skill Matrix module MUST align with the existing In Time Pro (ITP) technology stack. The module is not a standalone service; it is a feature within ITP.

**Rationale**: Integration with ITP (employee identity, org structure, auth, project allocation, L&D) is a core principle. Sharing the same stack avoids duplicate runtimes, auth, and data access patterns and keeps deployment and operations unified.

**Alternatives considered**:
- Standalone microservice: Rejected for initial scope; would require duplicate auth and org resolution and more operational complexity.
- Different language than ITP: Rejected; would complicate embedding and maintenance.

**Action**: Resolve NEEDS CLARIFICATION in plan.md by filling Technical Context from ITP’s actual stack (e.g. .NET 8, Node 20, PostgreSQL) once confirmed. If ITP stack is not yet documented in this repo, leave plan.md with “Align with ITP” and add a single line per field (e.g. “Language/Version: Align with ITP backend”).

---

## Integration patterns with ITP

**Decision**: Skill Matrix consumes employee and org data from ITP via existing ITP APIs or shared database (read-only for employee/org). Skill Matrix exposes its own APIs (skill framework, employee skills, certifications, reports) for consumption by ITP modules (Project Allocation, Performance Review, L&D). Contracts are documented in `contracts/api-skill-matrix.md` and `contracts/integration-itp.md`.

**Rationale**: Constitution requires no duplication of employee/org data and integration via defined contracts. Clear consumer/provider boundaries support independent evolution and testing.

**Alternatives considered**:
- Skill Matrix owning a copy of employee/org: Rejected (constitution violation).
- Tight coupling (direct DB writes from other modules into Skill Matrix tables): Rejected; use APIs or events to keep module boundary clear.

---

## Certification file storage

**Decision**: Certificate files (PDF, JPG, PNG; max 5MB) are stored using the same mechanism as ITP for user-uploaded documents (e.g. blob storage or existing attachment service). Skill Matrix stores only a reference (file_ref) in the Certification entity.

**Rationale**: Reusing ITP’s document storage ensures consistent security, retention, and access control and avoids introducing a new storage system.

---

## Summary for plan.md Technical Context

- **Language/Version**: Align with ITP backend (fill when ITP stack is confirmed).
- **Primary Dependencies**: Same as ITP (web framework, ORM, auth).
- **Storage**: Same as ITP DB; Skill Matrix adds Category, SubCategory, Skill, EmployeeSkill, Certification (and optional history). Certification files via ITP document/attachment mechanism.
- **Testing**: Align with ITP (unit, integration, contract tests for Skill Matrix APIs).
- **Target Platform**: Same as ITP.
- **Project Type**: Module within existing web application.
- **Performance Goals / Constraints / Scale**: Per plan.md; no additional research findings.

All NEEDS CLARIFICATION in plan.md are resolved by “align with ITP” plus the decisions above; specific values are filled when ITP stack documentation is available.
