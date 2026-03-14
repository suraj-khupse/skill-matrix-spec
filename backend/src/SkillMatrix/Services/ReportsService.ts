/**
 * Reports: skill gap analysis, team capability, organization heatmap.
 * Enforce role-based scope: Manager = own team; HR Admin/Leadership = org or configured scope.
 * See specs/001-skill-matrix-module/contracts/api-skill-matrix.md
 */

export interface SkillGapRow {
  skill_id: string;
  skill_name: string;
  category: string;
  sub_category: string;
  required_count: number;
  current_count: number;
  gap: number;
}

export interface TeamCapabilitySummary {
  team_id: string;
  summary: Array<{ skill_id: string; skill_name: string; level: string; employee_count: number }>;
  employees: Array<{ employee_id: string; skills: unknown[] }>;
}

export class ReportsService {
  async getSkillGaps(filters: { org_unit_id?: string; category_id?: string; skill_id?: string }): Promise<SkillGapRow[]> {
    // TODO: compute required vs current by scope; respect role
    return [];
  }

  async getTeamCapability(managerIdOrTeamId: string, categoryId?: string): Promise<TeamCapabilitySummary | null> {
    // TODO: resolve team from ITP; aggregate skills and levels
    return null;
  }

  async getHeatmap(categoryId?: string, subCategoryId?: string): Promise<unknown[]> {
    // TODO: coverage/density by org or team
    return [];
  }
}
