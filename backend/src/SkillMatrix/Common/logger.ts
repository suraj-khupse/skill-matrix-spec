/**
 * Simple logger for Skill Matrix backend.
 * Replace with ITP's logging when integrating.
 */

const PREFIX = '[SkillMatrix]';

export const logger = {
  info(message: string, meta?: Record<string, unknown>): void {
    console.log(`${PREFIX} INFO ${message}`, meta ?? '');
  },
  warn(message: string, meta?: Record<string, unknown>): void {
    console.warn(`${PREFIX} WARN ${message}`, meta ?? '');
  },
  error(message: string, err?: unknown, meta?: Record<string, unknown>): void {
    console.error(`${PREFIX} ERROR ${message}`, err ?? '', meta ?? '');
  },
};
