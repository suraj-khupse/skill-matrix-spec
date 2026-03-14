# Registering Skill Matrix in ITP

1. **Route prefix**: Mount Skill Matrix routes at `/api/skill-matrix`. Ensure ITP auth middleware runs before these routes so that `req.user` (or equivalent) has `employee_id` and `role` (Employee | Manager | HR Admin | Leadership).

2. **Module registration**: Add this module to the ITP solution or package configuration (e.g. reference `src/SkillMatrix` or the compiled package) and call `registerSkillMatrixRoutes(router)` (or the equivalent in your stack) at startup.

3. **Database**: Run migrations in `migrations/` (or equivalent) to create Category, SubCategory, Skill, EmployeeSkill, Certification tables. Ensure FK to ITP employee table uses the same `employee_id` scheme.
