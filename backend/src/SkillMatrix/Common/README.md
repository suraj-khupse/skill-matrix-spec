# Skill Matrix — Common backend code

Shared utilities, errors, validation, logging, and middleware used across the Skill Matrix API.

## Contents

| File | Purpose |
|------|--------|
| **constants.ts** | `API_PREFIX`, `PROFICIENCY_LEVELS`, `VALIDATION_METHODS`, `APPROVAL_STATUSES`, `CERTIFICATION_MAX_BYTES`, `CERTIFICATION_ALLOWED_MIMES` |
| **errors.ts** | `AppError`, `ErrorCodes`, helpers: `badRequest`, `notFound`, `forbidden`, `validation`, `conflict`, `internal`, `toJson`, `isAppError` |
| **validation.ts** | `validateProficiencyLevel`, `requireProficiencyLevel`, `requireApprovalStatus`, `requireNonEmptyString`, `requireId` |
| **logger.ts** | `logger.info`, `logger.warn`, `logger.error` (replace with ITP logger when integrating) |
| **middleware.ts** | `asyncHandler(fn)` — wraps async route handlers so rejections go to `next(err)`; `errorHandler(err, req, res, next)` — formats `AppError` as JSON and logs |

## Usage

- **Routes**: Throw `badRequest('message')`, `notFound('message')`, etc. Let `errorHandler` send the response.
- **Validation**: Use `requireProficiencyLevel(body.level)`, `requireId(req.params.id, 'id')` before calling services.
- **Server**: Register routes with a wrapper that uses `asyncHandler`, then add `errorHandler` as the last middleware.
