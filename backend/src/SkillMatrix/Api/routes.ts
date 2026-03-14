/**
 * Skill Matrix API routes — mount at /api/skill-matrix in ITP.
 * Auth middleware must run before these routes. Resolve employee_id and role from ITP context.
 * See specs/001-skill-matrix-module/contracts/api-skill-matrix.md and Api/role-access.md
 */

import type { Request, Response } from 'express';
import { FrameworkService } from '../Services/FrameworkService';
import { EmployeeSkillService } from '../Services/EmployeeSkillService';
import { CertificationService } from '../Services/CertificationService';
import { ReportsService } from '../Services/ReportsService';
import { API_PREFIX } from '../Common/constants';
import { badRequest, notFound } from '../Common/errors';
import { requireProficiencyLevel, requireId, requireApprovalStatus } from '../Common/validation';

export { API_PREFIX };
export const SKILL_MATRIX_PREFIX = API_PREFIX;

const frameworkService = new FrameworkService();
const employeeSkillService = new EmployeeSkillService();
const certificationService = new CertificationService();
const reportsService = new ReportsService();

type Req = Request & { user?: { employee_id: string; role: string } };
type Wrap = (fn: (req: Req, res: Response) => Promise<void>) => (req: Request, res: Response, next: (err?: unknown) => void) => void;

function noopWrap<T>(fn: T): T {
  return fn;
}

export function registerSkillMatrixRoutes(
  router: { get: (path: string, handler: (req: Request, res: Response, next?: (err?: unknown) => void) => void) => void; post: (path: string, handler: (req: Request, res: Response, next?: (err?: unknown) => void) => void) => void; put: (path: string, handler: (req: Request, res: Response, next?: (err?: unknown) => void) => void) => void },
  wrap: Wrap = noopWrap as Wrap
): void {
  const p = API_PREFIX;

  router.get(`${p}/categories`, wrap(async (_req, res) => {
    const items = await frameworkService.listCategories();
    res.status(200).json({ items });
  }));
  router.get(`${p}/categories/:id`, wrap(async (req, res) => {
    const id = requireId(req.params?.id, 'id');
    const cat = await frameworkService.getCategoryWithSubCategories(id);
    if (!cat) throw notFound('Category not found');
    res.status(200).json(cat);
  }));
  router.get(`${p}/skills`, wrap(async (req, res) => {
    const filters = { category_id: req.query?.category_id as string, sub_category_id: req.query?.sub_category_id as string };
    const items = await frameworkService.listSkills(filters);
    res.status(200).json({ items });
  }));

  router.get(`${p}/me/skills`, wrap(async (req, res) => {
    const employeeId = (req as Req).user?.employee_id ?? 'current-user-placeholder';
    const items = await employeeSkillService.listMySkills(employeeId);
    res.status(200).json({ items });
  }));
  router.post(`${p}/me/skills`, wrap(async (req, res) => {
    const employeeId = (req as Req).user?.employee_id ?? 'current-user-placeholder';
    const body = req.body as { skill_id?: string; level?: unknown };
    const skillId = body?.skill_id?.trim();
    if (!skillId) throw badRequest('skill_id is required');
    const level = requireProficiencyLevel(body?.level);
    const created = await employeeSkillService.addSkill(employeeId, skillId, level);
    res.status(201).json(created);
  }));
  router.put(`${p}/me/skills/:employeeSkillId`, wrap(async (req, res) => {
    const employeeId = (req as Req).user?.employee_id ?? 'current-user-placeholder';
    const employeeSkillId = requireId(req.params?.employeeSkillId, 'employeeSkillId');
    const body = req.body as { level?: unknown };
    const level = requireProficiencyLevel(body?.level);
    const updated = await employeeSkillService.updateLevel(employeeId, employeeSkillId, level);
    if (!updated) throw notFound('EmployeeSkill not found');
    res.status(200).json(updated);
  }));

  router.get(`${p}/employees/:employeeId/skills`, wrap(async (req, res) => {
    const employeeId = requireId(req.params?.employeeId, 'employeeId');
    const items = await employeeSkillService.getEmployeeSkills(employeeId);
    res.status(200).json({ items });
  }));
  router.post(`${p}/employees/:employeeId/skills/:employeeSkillId/validate`, wrap(async (req, res) => {
    const managerId = (req as Req).user?.employee_id ?? 'manager-placeholder';
    const employeeId = requireId(req.params?.employeeId, 'employeeId');
    const employeeSkillId = requireId(req.params?.employeeSkillId, 'employeeSkillId');
    const body = req.body as { validation_method?: string; notes?: string };
    const updated = await employeeSkillService.validateSkill(managerId, employeeId, employeeSkillId, (body?.validation_method as any) ?? 'ManagerValidation', body?.notes);
    if (!updated) throw notFound('Not found or not authorized');
    res.status(200).json(updated);
  }));

  router.get(`${p}/me/certifications`, wrap(async (req, res) => {
    const employeeId = (req as Req).user?.employee_id ?? 'current-user-placeholder';
    const items = await certificationService.listMyCertifications(employeeId);
    res.status(200).json({ items });
  }));
  router.post(`${p}/me/certifications`, wrap(async (_req, res) => {
    res.status(501).json({ error: 'not_implemented', message: 'Wire file upload to ITP document storage and CertificationService.upload' });
  }));
  router.post(`${p}/certifications/:certificationId/approve`, wrap(async (req, res) => {
    const approvedById = (req as Req).user?.employee_id ?? 'manager-placeholder';
    const certificationId = requireId(req.params?.certificationId, 'certificationId');
    const body = req.body as { approval_status?: unknown };
    const approvalStatus = requireApprovalStatus(body?.approval_status);
    const updated = await certificationService.setApproval(certificationId, approvalStatus, approvedById);
    if (!updated) throw notFound('Not found or not authorized');
    res.status(200).json(updated);
  }));

  router.get(`${p}/reports/skill-gaps`, wrap(async (req, res) => {
    const filters = { org_unit_id: req.query?.org_unit_id as string, category_id: req.query?.category_id as string, skill_id: req.query?.skill_id as string };
    const gaps = await reportsService.getSkillGaps(filters);
    res.status(200).json({ gaps, filters_applied: filters });
  }));
  router.get(`${p}/reports/team-capability`, wrap(async (req, res) => {
    const result = await reportsService.getTeamCapability(req.query?.manager_id ?? req.query?.team_id ?? '', req.query?.category_id as string);
    if (!result) throw notFound('Team not found');
    res.status(200).json(result);
  }));
  router.get(`${p}/reports/heatmap`, wrap(async (req, res) => {
    const rows = await reportsService.getHeatmap(req.query?.category_id as string, req.query?.sub_category_id as string);
    res.status(200).json({ rows });
  }));
}
