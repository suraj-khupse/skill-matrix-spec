-- Skill Matrix module schema per specs/001-skill-matrix-module/data-model.md
-- Run in ITP DB; replace employee_id type with ITP's employee table PK type.

-- Category: top-level skill grouping
CREATE TABLE IF NOT EXISTS skill_matrix_category (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL UNIQUE,
  description TEXT,
  display_order INT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by VARCHAR(255)
);

-- SubCategory: under Category
CREATE TABLE IF NOT EXISTS skill_matrix_sub_category (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID NOT NULL REFERENCES skill_matrix_category(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  display_order INT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(category_id, name)
);

-- Skill: leaf in framework
CREATE TABLE IF NOT EXISTS skill_matrix_skill (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sub_category_id UUID NOT NULL REFERENCES skill_matrix_sub_category(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  definition TEXT NOT NULL,
  display_order INT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- EmployeeSkill: employee_id references ITP employee table
CREATE TABLE IF NOT EXISTS skill_matrix_employee_skill (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id VARCHAR(255) NOT NULL,
  skill_id UUID NOT NULL REFERENCES skill_matrix_skill(id) ON DELETE CASCADE,
  level VARCHAR(50) NOT NULL CHECK (level IN ('Beginner', 'Intermediate', 'Advanced', 'Expert')),
  validation_method VARCHAR(50) NOT NULL CHECK (validation_method IN ('SelfAssessment', 'ManagerValidation', 'PeerValidation', 'SystemGenerated')),
  validated_by_id VARCHAR(255),
  validated_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(employee_id, skill_id)
);

-- Certification
CREATE TABLE IF NOT EXISTS skill_matrix_certification (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id VARCHAR(255) NOT NULL,
  skill_id UUID REFERENCES skill_matrix_skill(id) ON DELETE SET NULL,
  name VARCHAR(500) NOT NULL,
  issuer VARCHAR(255),
  issued_date DATE,
  file_ref VARCHAR(1024) NOT NULL,
  approval_status VARCHAR(50) NOT NULL DEFAULT 'Pending' CHECK (approval_status IN ('Pending', 'Approved', 'Rejected')),
  approved_by_id VARCHAR(255),
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_employee_skill_employee ON skill_matrix_employee_skill(employee_id);
CREATE INDEX IF NOT EXISTS idx_employee_skill_skill ON skill_matrix_employee_skill(skill_id);
CREATE INDEX IF NOT EXISTS idx_certification_employee ON skill_matrix_certification(employee_id);
