/**
 * Framework read service: list categories, subcategories, skills.
 * Write (create/update/delete Category, SubCategory, Skill) restricted to HR Admin — enforce in API layer.
 * See specs/001-skill-matrix-module/contracts/api-skill-matrix.md
 */

import type { Category, SubCategory, Skill } from '../Models/types';
import { dummyCategories, dummySubCategories, dummySkills } from '../Data/dummyData';

export interface FrameworkFilters {
  category_id?: string;
  sub_category_id?: string;
}

export class FrameworkService {
  /** List all categories (for framework browse). */
  async listCategories(): Promise<Category[]> {
    return [...dummyCategories];
  }

  /** Get category by id with subcategories. */
  async getCategoryWithSubCategories(id: string): Promise<Category & { sub_categories: SubCategory[] } | null> {
    const category = dummyCategories.find((c) => c.id === id);
    if (!category) return null;
    const sub_categories = dummySubCategories.filter((s) => s.category_id === id);
    return { ...category, sub_categories };
  }

  /** List skills with optional category/subcategory filter. */
  async listSkills(filters?: FrameworkFilters): Promise<Skill[]> {
    let list = dummySkills.filter((s) => s.is_active);
    if (filters?.sub_category_id) {
      list = list.filter((s) => s.sub_category_id === filters.sub_category_id);
    }
    if (filters?.category_id) {
      const subIds = dummySubCategories.filter((s) => s.category_id === filters.category_id).map((s) => s.id);
      list = list.filter((s) => subIds.includes(s.sub_category_id));
    }
    return list;
  }

  /** Create/update/delete Category, SubCategory, Skill — HR Admin only (check role in API). */
  async createCategory(data: Omit<Category, 'id' | 'created_at' | 'updated_at'>): Promise<Category> {
    throw new Error('Not implemented: wire to repository');
  }
  async updateCategory(id: string, data: Partial<Category>): Promise<Category | null> {
    throw new Error('Not implemented: wire to repository');
  }
  async deleteCategory(id: string): Promise<boolean> {
    throw new Error('Not implemented: wire to repository');
  }
  async createSubCategory(categoryId: string, data: Omit<SubCategory, 'id' | 'category_id' | 'created_at' | 'updated_at'>): Promise<SubCategory> {
    throw new Error('Not implemented: wire to repository');
  }
  async createSkill(subCategoryId: string, data: Omit<Skill, 'id' | 'sub_category_id' | 'created_at' | 'updated_at'>): Promise<Skill> {
    throw new Error('Not implemented: wire to repository');
  }
  async updateSkill(id: string, data: Partial<Skill>): Promise<Skill | null> {
    throw new Error('Not implemented: wire to repository');
  }
}
