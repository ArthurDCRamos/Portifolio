
import type { GitHubRepo } from "./tipos";
import { filtrarHtmlReadme } from "./leitor-readme";

// ============================================================
// CACHE DE REQUISICOES
// ============================================================

const cacheRequisicoesRepositorios = new Map<
  string,
  Promise<{ repos: GitHubRepo[]; status: number }>
>();

const cacheRequisicoesReadme = new Map<
  string,
  Promise<string | null>
>();

// ============================================================
// CONFIGURACAO HTTP
// ============================================================

function obterHeadersGitHub(accept: string): HeadersInit {
  const headers: Record<string, string> = {
    Accept: accept,
    "User-Agent": "nextjs-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  const token = process.env.GITHUB_TOKEN?.trim();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

// ============================================================
// BUSCA DE REPOSITORIOS
// ============================================================

export function fetchRawReposCached(
  username: string
): Promise<{ repos: GitHubRepo[]; status: number }> {
  const chave = username.toLowerCase();

  const requisicaoExistente = cacheRequisicoesRepositorios.get(chave);

  if (requisicaoExistente) {
    return requisicaoExistente;
  }

  const requisicao = (async () => {
    try {
      const url = `https://api.github.com/users/${encodeURIComponent(
        username
      )}/repos?per_page=100&sort=pushed`;

      const resposta = await fetch(url, {
        headers: obterHeadersGitHub("application/vnd.github+json"),
        cache: "force-cache",
      });

      if (!resposta.ok) {
        const restante = resposta.headers.get("x-ratelimit-remaining");

        console.warn(
          `[github] Falha ao buscar repos de "${username}": status ${resposta.status} (remaining: ${restante ?? "n/a"})`
        );

        return { repos: [], status: resposta.status };
      }

      const dados: unknown = await resposta.json();

      if (!Array.isArray(dados)) {
        return { repos: [], status: 500 };
      }

      return {
        repos: dados as GitHubRepo[],
        status: resposta.status,
      };
    } catch (erro) {
      console.warn("[github] Erro de rede ao consultar API:", erro);

      return { repos: [], status: 0 };
    }
  })();

  cacheRequisicoesRepositorios.set(chave, requisicao);

  return requisicao;
}

// ============================================================
// BUSCA DE README
// ============================================================

export function fetchRepoReadmeCached(
  username: string,
  repoName: string,
  branch = "main"
): Promise<string | null> {
  const chave = `${username.toLowerCase()}/${repoName.toLowerCase()}`;

  const requisicaoExistente = cacheRequisicoesReadme.get(chave);

  if (requisicaoExistente) {
    return requisicaoExistente;
  }

  const requisicao = (async () => {
    try {
      const resposta = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(
          username
        )}/${encodeURIComponent(repoName)}/readme`,
        {
          headers: obterHeadersGitHub("application/vnd.github.html+json"),
          cache: "force-cache",
        }
      );

      if (!resposta.ok) return null;

      const htmlOriginal = await resposta.text();

      const htmlFiltrado = filtrarHtmlReadme(
        htmlOriginal,
        username,
        repoName,
        branch
      );

      return htmlFiltrado || null;
    } catch {
      return null;
    }
  })();

  cacheRequisicoesReadme.set(chave, requisicao);

  return requisicao;
}
