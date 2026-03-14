const API = '/api/skill-matrix';

export async function api<T = unknown>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(API + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });
  const data = res.ok ? await res.json() : null;
  if (!res.ok) throw new Error((data as { message?: string })?.message || res.statusText || 'Request failed');
  return data as T;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  display_order?: number;
}

export interface Skill {
  id: string;
  sub_category_id: string;
  name: string;
  definition: string;
  display_order?: number;
  is_active: boolean;
}

export interface EmployeeSkill {
  id: string;
  skill_id: string;
  skill?: { name: string; definition?: string; sub_category?: string; category?: string };
  level: string;
  validation_method: string;
  validated_by_id?: string;
  validated_at?: string;
}

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'] as const;
