/**
 * Shared constants for the Skill Matrix backend.
 * Align with specs/001-skill-matrix-module/data-model.md and non-negotiables.
 */

export const API_PREFIX = '/api/skill-matrix';
/** @deprecated Use API_PREFIX */
export const SKILL_MATRIX_PREFIX = API_PREFIX;

export const PROFICIENCY_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'] as const;
export type ProficiencyLevel = (typeof PROFICIENCY_LEVELS)[number];

export const VALIDATION_METHODS = ['SelfAssessment', 'ManagerValidation', 'PeerValidation', 'SystemGenerated'] as const;
export type ValidationMethod = (typeof VALIDATION_METHODS)[number];

export const APPROVAL_STATUSES = ['Pending', 'Approved', 'Rejected'] as const;
export type ApprovalStatus = (typeof APPROVAL_STATUSES)[number];

/** Max certification file size in bytes (5MB per spec). */
export const CERTIFICATION_MAX_BYTES = 5 * 1024 * 1024;

/** Allowed MIME types for certification upload. */
export const CERTIFICATION_ALLOWED_MIMES = ['application/pdf', 'image/jpeg', 'image/png'] as const;
