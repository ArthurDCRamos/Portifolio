
import type { Project } from "@/types/project";

import type {
  FetchGitHubReposOptions,
  FetchGitHubProjectBySlugOptions,
} from "./tipos";

import {
  fetchRawReposCached,
  fetchRepoReadmeCached,
} from "./cliente";

import { mapearRepositorioParaProjeto } from "./mapeador-projetos";

// ============================================================
// BUSCA E LISTAGEM DE REPOSITORIOS
// ============================================================

export async function fetchGitHubRepos({
  username,
  topic,
  includeReadme = false,
  limit,
  fallbackProjects = [],
}: FetchGitHubReposOptions): Promise<Project[]> {
  // Indexa os projetos locais para relacioná-los aos repositórios.
  const projetosAlternativos = new Map<string, Project>();

  for (const projeto of fallbackProjects) {
    projetosAlternativos.set(
      projeto.slug.toLowerCase(),
      projeto
    );
  }

  // Consulta os repositórios.
  const { repos, status } = await fetchRawReposCached(username);

  // Mantém os projetos locais como alternativa em caso de falha.
  if (status !== 200 || repos.length === 0) {
    return limit
      ? fallbackProjects.slice(0, limit)
      : fallbackProjects;
  }

  // Aplica os filtros existentes.
  const repositoriosFiltrados = repos.filter((repositorio) => {
    if (repositorio.fork || repositorio.archived) return false;

    if (
      topic &&
      !repositorio.topics?.includes(topic)
    ) {
      return false;
    }

    return true;
  });

  const repositoriosSelecionados = limit
    ? repositoriosFiltrados.slice(0, limit)
    : repositoriosFiltrados;

  // Monta os projetos a partir dos repositórios selecionados.
  return Promise.all(
    repositoriosSelecionados.map(async (repositorio, indice) => {
      const readme = includeReadme
        ? await fetchRepoReadmeCached(
            username,
            repositorio.name,
            repositorio.default_branch ?? "main"
          )
        : null;

      return mapearRepositorioParaProjeto(
        repositorio,
        indice,
        readme,
        projetosAlternativos.get(
          repositorio.name.toLowerCase()
        )
      );
    })
  );
}

// ============================================================
// BUSCA INDIVIDUAL DE PROJETO
// ============================================================

export async function fetchGitHubProjectBySlug({
  username,
  slug,
  topic,
  fallbackProjects = [],
}: FetchGitHubProjectBySlugOptions): Promise<Project | null> {
  const slugNormalizado = decodeURIComponent(slug).toLowerCase();

  // Procura primeiro uma versão local do projeto.
  const projetoAlternativo = fallbackProjects.find(
    (projeto) =>
      projeto.slug.toLowerCase() === slugNormalizado
  );

  // Consulta os repositórios.
  const { repos, status } = await fetchRawReposCached(username);

  // Recupera a versão local caso a API esteja indisponível.
  if (status !== 200 || repos.length === 0) {
    return projetoAlternativo ?? null;
  }

  // Aplica os mesmos filtros da listagem.
  const repositoriosFiltrados = repos.filter((repositorio) => {
    if (repositorio.fork || repositorio.archived) return false;

    if (
      topic &&
      !repositorio.topics?.includes(topic)
    ) {
      return false;
    }

    return true;
  });

  const indiceRepositorio = repositoriosFiltrados.findIndex(
    (repositorio) =>
      repositorio.name.toLowerCase() === slugNormalizado
  );

  // Se não encontrar o repositório, usa a versão local.
  if (indiceRepositorio === -1) {
    return projetoAlternativo ?? null;
  }

  const repositorio = repositoriosFiltrados[indiceRepositorio];

  // A página individual continua buscando o README.
  const readme = await fetchRepoReadmeCached(
    username,
    repositorio.name,
    repositorio.default_branch ?? "main"
  );

  return mapearRepositorioParaProjeto(
    repositorio,
    indiceRepositorio,
    readme,
    projetoAlternativo
  );
}
