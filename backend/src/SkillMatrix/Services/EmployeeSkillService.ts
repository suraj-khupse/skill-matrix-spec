/**
 * Employee skills: add, update, list my skills; manager validate.
 * Validation: no duplicate (employee_id, skill_id); level in [Beginner, Intermediate, Advanced, Expert]; skill exists and is_active.
 * See specs/001-skill-matrix-module/data-model.md and contracts/api-skill-matrix.md
 */

import type { EmployeeSkill, ProficiencyLevel, ValidationMethod } from '../Models/types';
import { dummyEmployeeSkills } from '../Data/dummyData';

const LEVELS: ProficiencyLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

/** Response shape for list my skills (includes nested skill for display). */
export type EmployeeSkillWithSkill = EmployeeSkill & { skill?: { name: string; definition?: string } };

export class EmployeeSkillService {
  /** Add skill for current employee (SelfAssessment). */
  async addSkill(employeeId: string, skillId: string, level: ProficiencyLevel): Promise<EmployeeSkill> {
    if (!LEVELS.includes(level)) throw new Error('Invalid level');
    // TODO: check skill exists and is_active; check no duplicate (employee_id, skill_id); insert
    throw new Error('Not implemented: wire to repository');
  }

  /** Update level for my skill. */
  async updateLevel(employeeId: string, employeeSkillId: string, level: ProficiencyLevel): Promise<EmployeeSkill | null> {
    if (!LEVELS.includes(level)) throw new Error('Invalid level');
    // TODO: update only if employee_id matches
    throw new Error('Not implemented: wire to repository');
  }

  /** List my skills (stub: returns dummy data for dev-user). */
  async listMySkills(employeeId: string): Promise<EmployeeSkillWithSkill[]> {
    return dummyEmployeeSkills.filter((es) => es.employee_id === employeeId);
  }

  /** Manager validate: set validation_method, validated_by_id, validated_at. Enforce manager is report's manager (ITP). */
  async validateSkill(
    managerId: string,
    employeeId: string,
    employeeSkillId: string,
    validationMethod: ValidationMethod,
    notes?: string
  ): Promise<EmployeeSkill | null> {
    // TODO: resolve direct reports from ITP; ensure employeeId is report of managerId; then update
    throw new Error('Not implemented: wire to repository and ITP');
  }

  /** Get employee skills (manager/HR: only if permitted scope). */
  async getEmployeeSkills(employeeId: string): Promise<EmployeeSkillWithSkill[]> {
    return this.listMySkills(employeeId);
  }
}
