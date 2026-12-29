
import type { ContributionDay } from "./github/tipos";

import { buscarContribuicoesGithub } from "./github/contribuicoes";

// ============================================================
// EXPORTACOES DOS PROJETOS
// ============================================================

export {
  fetchGitHubRepos,
  fetchGitHubProjectBySlug,
} from "./github/projetos";

// ============================================================
// EXPORTACOES DOS TIPOS
// ============================================================

export type {
  GitHubRepo,
  ReadmeSection,
  EnrichedProject,
  FetchGitHubReposOptions,
  FetchGitHubProjectBySlugOptions,
  ContributionDay,
} from "./github/tipos";

// ============================================================
// COMPATIBILIDADE COM A API ANTERIOR
// ============================================================

export async function fetchGithubContributions(
  username: string
): Promise<{
  days: ContributionDay[];
  total: number;
}> {
  const dados = await buscarContribuicoesGithub(username);

  return {
    days: dados.dias.map((dia) => ({
      date: dia.data,
      count: dia.quantidade,
      level: dia.nivel,
    })),
    total: dados.total,
  };
}
