/**
 * Skill Matrix entity types per specs/001-skill-matrix-module/data-model.md
 */

export type ProficiencyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type ValidationMethod = 'SelfAssessment' | 'ManagerValidation' | 'PeerValidation' | 'SystemGenerated';

export type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Category {
  id: string;
  name: string;
  description?: string;
  display_order?: number;
  created_at: string;
  updated_at: string;
  created_by?: string;
}

export interface SubCategory {
  id: string;
  category_id: string;
  name: string;
  description?: string;
  display_order?: number;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  sub_category_id: string;
  name: string;
  definition: string;
  display_order?: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface EmployeeSkill {
  id: string;
  employee_id: string;
  skill_id: string;
  level: ProficiencyLevel;
  validation_method: ValidationMethod;
  validated_by_id?: string;
  validated_at?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Certification {
  id: string;
  employee_id: string;
  skill_id?: string;
  name: string;
  issuer?: string;
  issued_date?: string;
  file_ref: string;
  approval_status: ApprovalStatus;
  approved_by_id?: string;
  approved_at?: string;
  created_at: string;
  updated_at: string;
}
