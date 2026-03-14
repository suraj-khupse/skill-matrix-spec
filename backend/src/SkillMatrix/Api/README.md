# Skill Matrix — API

REST endpoints under `/api/skill-matrix/` per `specs/001-skill-matrix-module/contracts/api-skill-matrix.md`.

- **Framework**: GET /categories, GET /categories/:id, GET /skills; HR Admin: POST/PUT/DELETE categories, subcategories, skills.
- **Me**: GET/POST/PUT /me/skills, GET/POST /me/certifications.
- **Employees** (manager/HR): GET /employees/:id/skills, POST /employees/:id/skills/:employeeSkillId/validate.
- **Certifications**: POST /certifications/:id/approve.
- **Reports**: GET /reports/skill-gaps, /reports/team-capability, /reports/heatmap.

Auth and role resolution delegated to ITP; apply route prefix and auth middleware in ITP startup.
