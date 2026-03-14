/**
 * Dummy data for local/stub run — categories, subcategories, skills, and sample employee skills.
 * Replace with DB-backed data when wired to ITP.
 */

import type { Category, SubCategory, Skill, EmployeeSkill } from '../Models/types';

const now = new Date().toISOString();

export const dummyCategories: Category[] = [
  { id: 'cat-1', name: 'Development', description: 'Software development and engineering', display_order: 1, created_at: now, updated_at: now },
  { id: 'cat-2', name: 'Design', description: 'UX, UI, and visual design', display_order: 2, created_at: now, updated_at: now },
  { id: 'cat-3', name: 'DevOps & Cloud', description: 'Infrastructure and deployment', display_order: 3, created_at: now, updated_at: now },
];

export const dummySubCategories: SubCategory[] = [
  { id: 'sub-1', category_id: 'cat-1', name: 'Frontend', description: 'Client-side and UI development', display_order: 1, created_at: now, updated_at: now },
  { id: 'sub-2', category_id: 'cat-1', name: 'Backend', description: 'Server-side development', display_order: 2, created_at: now, updated_at: now },
  { id: 'sub-3', category_id: 'cat-2', name: 'UX Design', description: 'User experience and research', display_order: 1, created_at: now, updated_at: now },
  { id: 'sub-4', category_id: 'cat-3', name: 'Cloud', description: 'Cloud platforms and services', display_order: 1, created_at: now, updated_at: now },
];

export const dummySkills: Skill[] = [
  { id: 'skill-1', sub_category_id: 'sub-1', name: 'React', definition: 'Build user interfaces with React', display_order: 1, is_active: true, created_at: now, updated_at: now },
  { id: 'skill-2', sub_category_id: 'sub-1', name: 'TypeScript', definition: 'Typed JavaScript', display_order: 2, is_active: true, created_at: now, updated_at: now },
  { id: 'skill-3', sub_category_id: 'sub-1', name: 'Vite', definition: 'Frontend build tooling', display_order: 3, is_active: true, created_at: now, updated_at: now },
  { id: 'skill-4', sub_category_id: 'sub-2', name: 'Node.js', definition: 'Server-side JavaScript runtime', display_order: 1, is_active: true, created_at: now, updated_at: now },
  { id: 'skill-5', sub_category_id: 'sub-2', name: 'PostgreSQL', definition: 'Relational database', display_order: 2, is_active: true, created_at: now, updated_at: now },
  { id: 'skill-6', sub_category_id: 'sub-3', name: 'Figma', definition: 'UI design and prototyping', display_order: 1, is_active: true, created_at: now, updated_at: now },
  { id: 'skill-7', sub_category_id: 'sub-4', name: 'AWS', definition: 'Amazon Web Services', display_order: 1, is_active: true, created_at: now, updated_at: now },
];

/** Employee skills for stub user (dev-user) — include skill name for API response. */
export interface EmployeeSkillWithSkill extends EmployeeSkill {
  skill?: { name: string; definition?: string };
}

export const dummyEmployeeSkills: EmployeeSkillWithSkill[] = [
  {
    id: 'es-1',
    employee_id: 'dev-user',
    skill_id: 'skill-1',
    level: 'Intermediate',
    validation_method: 'SelfAssessment',
    created_at: now,
    updated_at: now,
    skill: { name: 'React', definition: 'Build user interfaces with React' },
  },
  {
    id: 'es-2',
    employee_id: 'dev-user',
    skill_id: 'skill-2',
    level: 'Advanced',
    validation_method: 'ManagerValidation',
    validated_at: now,
    created_at: now,
    updated_at: now,
    skill: { name: 'TypeScript', definition: 'Typed JavaScript' },
  },
  {
    id: 'es-3',
    employee_id: 'dev-user',
    skill_id: 'skill-4',
    level: 'Beginner',
    validation_method: 'SelfAssessment',
    created_at: now,
    updated_at: now,
    skill: { name: 'Node.js', definition: 'Server-side JavaScript runtime' },
  },
];
