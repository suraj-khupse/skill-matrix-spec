/**
 * Common API errors and response shape for Skill Matrix.
 * Use in services and routes; errorHandler middleware formats responses.
 */

export const ErrorCodes = {
  BAD_REQUEST: 'bad_request',
  NOT_FOUND: 'not_found',
  FORBIDDEN: 'forbidden',
  VALIDATION: 'validation',
  CONFLICT: 'conflict',
  INTERNAL: 'internal',
} as const;

export class AppError extends Error {
  constructor(
    public readonly code: keyof typeof ErrorCodes,
    message: string,
    public readonly statusCode: number = 400
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function badRequest(message: string): AppError {
  return new AppError('BAD_REQUEST', message, 400);
}

export function notFound(message: string): AppError {
  return new AppError('NOT_FOUND', message, 404);
}

export function forbidden(message: string): AppError {
  return new AppError('FORBIDDEN', message, 403);
}

export function validation(message: string): AppError {
  return new AppError('VALIDATION', message, 400);
}

export function conflict(message: string): AppError {
  return new AppError('CONFLICT', message, 409);
}

export function internal(message: string): AppError {
  return new AppError('INTERNAL', message, 500);
}

export function isAppError(e: unknown): e is AppError {
  return e instanceof AppError;
}

export function toJson(e: AppError): { error: string; message: string } {
  return { error: ErrorCodes[e.code], message: e.message };
}
