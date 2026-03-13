# Skill Matrix Module — REST API Contract

**Feature**: Skill Matrix Module  
**Branch**: main  
**Date**: 2025-03-12

This document defines the REST API exposed by the Skill Matrix module. All endpoints are relative to the ITP base URL (e.g. `/api/skill-matrix/...`). Authentication and authorization are delegated to ITP; caller must present valid ITP session or token. Responses are JSON unless noted.

---

## Common

- **Auth**: ITP session or bearer token; required for all endpoints.
- **Roles**: Endpoints enforce Employee | Manager | HR/Admin | Leadership as per spec.
- **Errors**: `4xx`/`5xx` with JSON body `{ "error": "<code>", "message": "<human-readable>" }`.
- **Ids**: Use same ID scheme as ITP for `employee_id`, `user_id`; internal UUIDs or longs for Category, SubCategory, Skill, EmployeeSkill, Certification.

---

## Skill Framework (read for most roles; write for HR/Admin only)

### List categories

`GET /categories`

**Response**: `200`  
Body: `{ "items": [ { "id", "name", "description", "display_order" } ] }`

### Get category with subcategories

`GET /categories/{categoryId}`

**Response**: `200`  
Body: `{ "id", "name", "description", "display_order", "sub_categories": [ { "id", "name", "description", "display_order" } ] }`

### List skills (optional filter by category / subcategory)

`GET /skills?category_id=&sub_category_id=`

**Response**: `200`  
Body: `{ "items": [ { "id", "sub_category_id", "name", "definition", "display_order", "is_active" } ] }`

### Create/update/delete Category, SubCategory, Skill

- `POST /categories`, `PUT /categories/{id}`, `DELETE /categories/{id}` — HR/Admin only.
- `POST /categories/{categoryId}/subcategories`, `PUT /subcategories/{id}`, `DELETE /subcategories/{id}` — HR/Admin only.
- `POST /subcategories/{subCategoryId}/skills`, `PUT /skills/{id}`, `DELETE /skills/{id}` (or PATCH to set `is_active: false`) — HR/Admin only.

Request bodies and response shapes follow the entity attributes in data-model.md.

---

## Employee skills (Employee: own; Manager: team; HR/Leadership: as per role)

### Get my skills

`GET /me/skills`

**Response**: `200`  
Body: `{ "items": [ { "id", "skill_id", "skill": { "name", "definition", "sub_category", "category" }, "level", "validation_method", "validated_by_id", "validated_at", "created_at", "updated_at" } ] }`

### Add or update my skill

`POST /me/skills`  
Body: `{ "skill_id", "level", "validation_method": "SelfAssessment" }`

`PUT /me/skills/{employeeSkillId}`  
Body: `{ "level", "validation_method" }` (optional fields)

**Response**: `201` / `200` with created or updated EmployeeSkill representation.

### Get employee skills (manager or HR/Leadership)

`GET /employees/{employeeId}/skills`

**Response**: `200` — same shape as `GET /me/skills` items.

### Manager validate employee skill

`POST /employees/{employeeId}/skills/{employeeSkillId}/validate`  
Body: `{ "validation_method": "ManagerValidation", "notes" }` (optional)

**Response**: `200` — updated EmployeeSkill with validated_by_id, validated_at set.

---

## Certifications

### Upload certification (employee)

`POST /me/certifications`  
Body: multipart or `{ "skill_id", "name", "issuer", "issued_date", "file_ref" }` (file upload contract may be separate)

**Response**: `201` — Certification with approval_status: Pending.

### Approve/reject certification (manager)

`POST /certifications/{certificationId}/approve`  
Body: `{ "approval_status": "Approved" | "Rejected" }`

**Response**: `200` — updated Certification.

### List my certifications

`GET /me/certifications`

**Response**: `200`  
Body: `{ "items": [ { "id", "skill_id", "name", "issuer", "issued_date", "file_ref", "approval_status", "approved_by_id", "approved_at" } ] }`

---

## Reports (Manager, HR/Admin, Leadership)

### Skill gap analysis

`GET /reports/skill-gaps?org_unit_id=&category_id=&skill_id=`

**Response**: `200`  
Body: `{ "gaps": [ { "skill_id", "skill_name", "category", "sub_category", "required_count", "current_count", "gap" } ], "filters_applied": { ... } }`  
(Exact shape can be refined; must support filtering by org/category/skill.)

### Team capability distribution

`GET /reports/team-capability?manager_id=|team_id=&category_id=`

**Response**: `200`  
Body: `{ "team_id", "summary": [ { "skill_id", "skill_name", "level", "employee_count" } ], "employees": [ { "employee_id", "skills": [ ... ] } ] }`

### Organization skill heatmap

`GET /reports/heatmap?category_id=&sub_category_id=`

**Response**: `200`  
Body: `{ "rows": [ { "skill_id", "skill_name", "category", "sub_category", "coverage_by_org_or_team": [ ... ] } ] }`  
(Structure can be matrix or long-form; must support category/subcategory filter.)

---

## Proficiency level enum

All request/response bodies that include level MUST use one of: `Beginner`, `Intermediate`, `Advanced`, `Expert`.

---

## Integration (consuming from ITP)

Skill Matrix does NOT define ITP’s APIs. The module assumes:

- **Resolve employee/organization**: ITP provides at least one of: current user’s employee_id, manager_id, org_unit_id; or an API like `GET /employees/me`, `GET /employees/{id}/manager`. Skill Matrix uses these IDs in its storage and reports.
- **Project Allocation / L&D / Performance Review**: They consume Skill Matrix via the endpoints above (e.g. `GET /employees/{id}/skills`) or via a shared DB view; exact contract for “consumers” is a separate agreement (see integration-itp.md).
