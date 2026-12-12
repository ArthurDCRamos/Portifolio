import type {
  Project,
  ProjectStatus,
  ProjectVisual,
} from "@/types/project";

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

export interface FetchGitHubReposOptions {
  username: string;
  topic?: string;
  includeReadme?: boolean;
  limit?: number;
  fallbackProjects?: Project[];
}

const VISUALS: ProjectVisual[] = ["amber", "steel", "copper"];

function mapStatus(repo: GitHubRepo): ProjectStatus {
  if (repo.topics?.includes("experimental") || repo.topics?.includes("wip")) {
    return "experimental";
  }
  if (repo.topics?.includes("in-progress")) {
    return "in-progress";
  }
  return "completed";
}

function mapCategory(repo: GitHubRepo): string {
  if (repo.topics?.length) {
    return repo.topics[0];
  }
  return repo.language ?? "Repository";
}

function filterReadmeHtml(html: string): string {
  return html
    .replace(/<img[^>]*>/gi, "")
    .replace(/<(script|style|iframe|object|embed)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<a[^>]*>\s*<\/a>/gi, "")
    .trim();
}

async function fetchRepoReadme(
  username: string,
  repoName: string
): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(
        username
      )}/${encodeURIComponent(repoName)}/readme`,
      {
        headers: {
          Accept: "application/vnd.github.html+json",
          "User-Agent": "nextjs-portfolio",
        },
      }
    );
    if (!res.ok) return null;
    const rawHtml = await res.text();
    const filtered = filterReadmeHtml(rawHtml);
    return filtered || null;
  } catch {
    return null;
  }
}

export async function fetchGitHubRepos({
  username,
  topic,
  includeReadme = false,
  limit,
  fallbackProjects = [],
}: FetchGitHubReposOptions): Promise<Project[]> {
  try {
    const url = `https://api.github.com/users/${encodeURIComponent(
      username
    )}/repos?per_page=100&sort=updated`;

    const res = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "nextjs-portfolio",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.warn(
        `[github] Falha ao buscar repos de "${username}": status ${res.status}`
      );
      return fallbackProjects;
    }

    const repos: GitHubRepo[] = await res.json();
    if (!Array.isArray(repos)) {
      console.warn("[github] Resposta inesperada da API do GitHub");
      return fallbackProjects;
    }

    const filtered = repos.filter((repo) => {
      if (repo.fork || repo.archived) return false;
      if (topic && !repo.topics?.includes(topic)) return false;
      return true;
    });

    console.log(
      `[github] ${username}: ${filtered.length} repos válidos de ${repos.length} retornados`
    );

    const sliced = limit ? filtered.slice(0, limit) : filtered;

    return Promise.all(
      sliced.map(async (repo, index) => {
        const readme = includeReadme
          ? await fetchRepoReadme(username, repo.name)
          : null;

        const updatedAt = repo.pushed_at ?? repo.updated_at;
        const year = String(new Date(updatedAt).getFullYear());
        const repoText = repo.description ?? readme ?? "";
        const technologies = Array.from(
          new Set([
            ...(repo.language ? [repo.language] : []),
            ...(repo.topics ?? []),
          ])
        );

        const links = [
          { label: "Repository", href: repo.html_url, external: true },
          ...(repo.homepage
            ? [{ label: "Homepage", href: repo.homepage, external: true }]
            : []),
        ];

        return {
          id: String(repo.id),
          slug: repo.name,
          title: repo.name,
          category: mapCategory(repo),
          status: mapStatus(repo),
          year,
          summary: repoText,
          description: readme ?? repoText,
          role: "",
          technologies,
          featured: Boolean(repo.topics?.includes("featured")),
          visual: VISUALS[index % VISUALS.length],
          overview: readme ?? repoText,
          challenge: "",
          solution: "",
          architecture: [],
          decisions: [],
          currentState: updatedAt,
          links,
        };
      })
    );
  } catch (err) {
    console.warn("[github] Erro de rede ao consultar API:", err);
    return fallbackProjects;
  }
}