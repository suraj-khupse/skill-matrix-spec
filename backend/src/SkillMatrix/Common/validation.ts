/**
 * Shared validation helpers for request body and IDs.
 * Use in routes or services before calling repository.
 */

import {
  PROFICIENCY_LEVELS,
  VALIDATION_METHODS,
  APPROVAL_STATUSES,
  type ProficiencyLevel,
  type ValidationMethod,
  type ApprovalStatus,
} from './constants';
import { validation } from './errors';

const LEVEL_SET = new Set<string>(PROFICIENCY_LEVELS);
const METHOD_SET = new Set<string>(VALIDATION_METHODS);
const STATUS_SET = new Set<string>(APPROVAL_STATUSES);

export function validateProficiencyLevel(value: unknown): value is ProficiencyLevel {
  return typeof value === 'string' && LEVEL_SET.has(value);
}

export function validateValidationMethod(value: unknown): value is ValidationMethod {
  return typeof value === 'string' && METHOD_SET.has(value);
}

export function validateApprovalStatus(value: unknown): value is ApprovalStatus {
  return typeof value === 'string' && STATUS_SET.has(value);
}

export function requireProficiencyLevel(value: unknown): ProficiencyLevel {
  if (!validateProficiencyLevel(value)) {
    throw validation(`level must be one of: ${PROFICIENCY_LEVELS.join(', ')}`);
  }
  return value;
}

export function requireNonEmptyString(value: unknown, fieldName: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw validation(`${fieldName} is required`);
  }
  return value.trim();
}

export function requireOptionalString(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== 'string') throw validation('Must be a string');
  return value.trim() || undefined;
}

export function requireId(value: unknown, paramName: string): string {
  const s = requireNonEmptyString(value, paramName);
  if (!s) throw validation(`${paramName} is required`);
  return s;
}

export function requireApprovalStatus(value: unknown): ApprovalStatus {
  if (!validateApprovalStatus(value)) {
    throw validation(`approval_status must be one of: ${APPROVAL_STATUSES.join(', ')}`);
  }
  return value;
}
