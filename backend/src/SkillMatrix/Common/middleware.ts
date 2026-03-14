/**
 * Common Express-style middleware for Skill Matrix API.
 * - asyncHandler: wraps async route handlers so rejections are passed to next().
 * - errorHandler: formats AppError as JSON and logs; use as final middleware.
 */

import type { Request, Response, NextFunction } from 'express';
import { isAppError, toJson } from './errors';
import { logger } from './logger';

export type AsyncRequestHandler = (req: Request, res: Response, next: NextFunction) => Promise<void>;

export function asyncHandler(fn: AsyncRequestHandler): (req: Request, res: Response, next: NextFunction) => void {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (isAppError(err)) {
    res.status(err.statusCode).json(toJson(err));
    if (err.statusCode >= 500) logger.error(err.message, err);
    return;
  }
  logger.error('Unhandled error', err);
  res.status(500).json({ error: 'internal', message: 'An unexpected error occurred' });
}
