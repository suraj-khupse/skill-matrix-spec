# Role-based access (spec section 2)

- **Employee**: Add/update own skills; upload certifications; view own profile. Resolve `employee_id` from ITP auth; allow only `/me/skills`, `/me/certifications` (own data).
- **Manager**: Above + validate direct reports’ skills; approve certifications; GET `/employees/:id/skills` only for direct reports; reports for own team. Resolve `manager_id` or direct reports from ITP.
- **HR Admin**: Framework create/update/delete (categories, subcategories, skills); reports within configured scope.
- **Leadership**: View-only reports (skill gaps, heatmap, team capability) for org or configured scope.

Enforce in middleware or per-route: read `role` from ITP context and allow/deny by endpoint and resource (e.g. employee_id vs current user).
