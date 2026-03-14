/**
 * Minimal server to run the Skill Matrix API + frontend locally.
 * Uses stub auth (no real DB). For full run, use ITP (see IMPLEMENTATION.md).
 */
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { registerSkillMatrixRoutes } from './src/SkillMatrix/Api/routes';
import { asyncHandler, errorHandler } from './src/SkillMatrix/Common/middleware';

function wrapSkillMatrixHandler(
  fn: (req: express.Request, res: express.Response) => Promise<void>
): (req: express.Request, res: express.Response, next: express.NextFunction) => void {
  return asyncHandler(async (req, res, next) => {
    await fn(req, res);
  });
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());

// Stub: set user so routes have employee_id (replace with ITP auth in production)
app.use((req: express.Request, _res: express.Response, next: () => void) => {
  (req as any).user = (req as any).user || { employee_id: 'dev-user', role: 'Employee' };
  next();
});

registerSkillMatrixRoutes(app, wrapSkillMatrixHandler);

// Frontend: serve React build from sibling frontend folder (SPA fallback for GET non-API)
const frontendDist = path.join(__dirname, '..', 'frontend', 'dist');
const indexHtml = path.join(frontendDist, 'index.html');
app.use(express.static(frontendDist));
app.get('*', (req: express.Request, res: express.Response) => {
  if (req.path.startsWith('/api')) return res.status(404).send('Not found');
  if (fs.existsSync(indexHtml)) return res.sendFile(indexHtml);
  res.status(404).send('Frontend not built. Run: cd frontend && npm run build');
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Skill Matrix API (stub) at http://localhost:${PORT}/api/skill-matrix`);
  console.log(`Frontend at http://localhost:${PORT}/`);
});
