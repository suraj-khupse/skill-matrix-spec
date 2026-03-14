# Skill Matrix — Models

Entity types per `specs/001-skill-matrix-module/data-model.md`.

- **Category**, **SubCategory**, **Skill**: Framework hierarchy (HR Admin manages).
- **EmployeeSkill**: Employee proficiency for a skill (level, validation_method, validated_by_id, validated_at).
- **Certification**: Uploaded document linked to employee and optionally skill; approval_status.

Employee and org data are owned by ITP; only `employee_id` (and optional `user_id`) are stored.
