
import type { Project } from "@/types/project";

// ============================================================
// REPOSITORIO GITHUB
// ============================================================

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  default_branch?: string;
  pushed_at: string | null;
  updated_at: string;
  created_at: string;
  fork: boolean;
  archived: boolean;
}

// ============================================================
// SECOES DO README
// ============================================================

export interface ReadmeSection {
  id: string;
  code: string;
  label: string;
  title: string;
  html: string;
}

// ============================================================
// PROJETO ENRIQUECIDO
// ============================================================

export type EnrichedProject = Project & {
  readmeSections?: ReadmeSection[];
};

// ============================================================
// OPÇÕES DE CONSULTA
// ============================================================

export interface FetchGitHubReposOptions {
  username: string;
  topic?: string;
  includeReadme?: boolean;
  limit?: number;
  fallbackProjects?: Project[];
}

export interface FetchGitHubProjectBySlugOptions {
  username: string;
  slug: string;
  topic?: string;
  fallbackProjects?: Project[];
}

// ============================================================
// CONTRIBUICOES
// ============================================================

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};
