# Skill Matrix — Services

Business logic per `specs/001-skill-matrix-module/contracts/api-skill-matrix.md`.

- **FrameworkService**: List/create/update/delete categories, subcategories, skills (read for all; write for HR Admin).
- **EmployeeSkillService**: Add/update/list my skills; manager validate; no duplicate (employee_id, skill_id).
- **CertificationService**: Upload (PDF/JPG/PNG, max 5MB), list my certifications, approve/reject (manager).
- **ReportsService**: Skill gap analysis, team capability, organization heatmap (role-scoped).

Resolve employee_id, manager_id, and roles from ITP context; do not duplicate employee/org data.
