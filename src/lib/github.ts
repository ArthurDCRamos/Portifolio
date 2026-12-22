import type {
  Project,
  ProjectArchitecture,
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

export interface ReadmeSection {
  id: string;
  code: string;
  label: string;
  title: string;
  html: string;
}

export type EnrichedProject = Project & {
  readmeSections?: ReadmeSection[];
};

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

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type ContributionApiResponse = {
  total?: { lastYear?: number };
  contributions?: ContributionDay[];
};

export async function fetchGithubContributions(username: string): Promise<{
  days: ContributionDay[];
  total: number;
}> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`
  );

  if (!res.ok) {
    throw new Error(`GitHub contributions HTTP ${res.status}`);
  }

  const data = (await res.json()) as ContributionApiResponse;

  return {
    days: (data.contributions ?? []).slice(-364),
    total: data.total?.lastYear ?? 0,
  };
}

interface ParsedBlock {
  title: string;
  html: string;
  plainLower: string;
}

const VISUALS: ProjectVisual[] = ["amber", "steel", "copper"];
const reposRequestCache = new Map<
  string,
  Promise<{ repos: GitHubRepo[]; status: number }>
>();
const readmeRequestCache = new Map<string, Promise<string | null>>();

function getGitHubHeaders(accept: string): HeadersInit {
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

function mapStatus(repo: GitHubRepo): ProjectStatus {
  if (repo.topics?.includes("experimental") || repo.topics?.includes("wip")) {
    return "experimental";
  }
  if (repo.topics?.includes("in-progress")) {
    return "in-progress";
  }
  return "completed";
}

function formatTitleFromSlug(value: string): string {
  return value
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function mapCategory(repo: GitHubRepo): string {
  if (repo.topics?.length) {
    return formatTitleFromSlug(repo.topics[0]);
  }
  return repo.language ?? "Repository";
}

function htmlToPlainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveRelativeAssetUrls(
  html: string,
  username: string,
  repoName: string,
  branch = "main"
): string {
  const rawBase = `https://raw.githubusercontent.com/${encodeURIComponent(
    username
  )}/${encodeURIComponent(repoName)}/${encodeURIComponent(branch)}/`;

  return html.replace(
    /(<img[^>]*\ssrc=["'])(?!https?:\/\/|data:|\/)([^"']+)(["'][^>]*>)/gi,
    (_match, prefix: string, relPath: string, suffix: string) => {
      const cleanPath = relPath.replace(/^\.?\//, "");
      return `${prefix}${rawBase}${cleanPath}${suffix}`;
    }
  );
}

function filterReadmeHtml(
  html: string,
  username: string,
  repoName: string,
  branch = "main"
): string {
  const withoutDangerous = html
    .replace(/<(script|style|iframe|object|embed)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<a[^>]*>\s*<\/a>/gi, "")
    .trim();

  return resolveRelativeAssetUrls(withoutDangerous, username, repoName, branch);
}

function extractSectionText(html: string, headings: string[]): string | null {
  const escaped = headings.map((h) =>
    h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const pattern = escaped.join("|");
  const regex = new RegExp(
    `<h[1-4][^>]*>\\s*(?:${pattern})\\s*<\\/h[1-4]>([\\s\\S]*?)(?=<h[1-4][^>]*>|$)`,
    "i"
  );
  const match = html.match(regex);
  if (!match?.[1]) return null;
  const text = htmlToPlainText(match[1]);
  return text || null;
}

function extractListItems(html: string, headings: string[]): string[] {
  const escaped = headings.map((h) =>
    h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const pattern = escaped.join("|");
  const regex = new RegExp(
    `<h[1-4][^>]*>\\s*(?:${pattern})\\s*<\\/h[1-4]>([\\s\\S]*?)(?=<h[1-4][^>]*>|$)`,
    "i"
  );
  const match = html.match(regex);
  if (!match?.[1]) return [];

  const items: string[] = [];
  const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
  let liMatch: RegExpExecArray | null;
  while ((liMatch = liRegex.exec(match[1])) !== null) {
    const clean = htmlToPlainText(liMatch[1]);
    if (clean) items.push(clean);
  }
  return items;
}

function splitReadmeIntoBlocks(html: string): ParsedBlock[] {
  const headingRegex = /<h([1-4])[^>]*>([\s\S]*?)<\/h\1>/gi;
  const matches = Array.from(html.matchAll(headingRegex));

  if (matches.length === 0) {
    const clean = html.trim();
    if (!clean) return [];
    return [
      {
        title: "Overview",
        html: clean,
        plainLower: htmlToPlainText(clean).toLowerCase(),
      },
    ];
  }

  const blocks: ParsedBlock[] = [];

  for (let i = 0; i < matches.length; i++) {
    const current = matches[i];
    const next = matches[i + 1];

    const startOfBody = (current.index ?? 0) + current[0].length;
    const endOfBody = next?.index ?? html.length;

    const title = htmlToPlainText(current[2]) || `Section ${i + 1}`;
    const bodyHtml = html.slice(startOfBody, endOfBody).trim();

    if (!bodyHtml) continue;

    blocks.push({
      title,
      html: bodyHtml,
      plainLower: `${title} ${htmlToPlainText(bodyHtml)}`.toLowerCase(),
    });
  }

  return blocks;
}

function buildReadmeSections(
  readmeHtml: string | null,
  fallbackProject?: Project
): ReadmeSection[] {
  if (!readmeHtml) return [];

  const blocks = splitReadmeIntoBlocks(readmeHtml);
  if (blocks.length === 0) return [];

  const rules: Array<{ code: string; label: string; keywords: string[] }> = [
    {
      code: "01",
      label: "OVERVIEW",
      keywords: ["sobre o projeto", "project overview", "overview", "objetivo"],
    },
    {
      code: "02",
      label: "CHALLENGE",
      keywords: ["desafios", "desafio", "challenge", "limitações", "limitacoes"],
    },
    {
      code: "03",
      label: "SOLUTION",
      keywords: [
        "solução",
        "solucao",
        "como funciona",
        "como a coleta funciona",
        "arquitetura",
        "solution",
      ],
    },
    {
      code: "04",
      label: "STRUCTURE",
      keywords: [
        "estrutura",
        "funcionalidades",
        "tecnologias",
        "instalação",
        "instalacao",
      ],
    },
  ];

  const usedIndexes = new Set<number>();
  const sections: ReadmeSection[] = [];

  for (const rule of rules) {
    const foundIndex = blocks.findIndex(
      (block, idx) =>
        !usedIndexes.has(idx) &&
        rule.keywords.some((kw) => block.plainLower.includes(kw))
    );

    if (foundIndex !== -1) {
      usedIndexes.add(foundIndex);
      const block = blocks[foundIndex];
      sections.push({
        id: `${rule.code}-${foundIndex}`,
        code: rule.code,
        label: rule.label,
        title: block.title,
        html: block.html,
      });
    }
  }

  blocks.forEach((block, idx) => {
    if (usedIndexes.has(idx)) return;
    const nextNum = String(sections.length + 1).padStart(2, "0");
    sections.push({
      id: `extra-${idx}`,
      code: nextNum,
      label: "README",
      title: block.title,
      html: block.html,
    });
  });

  if (sections.length === 0 && fallbackProject?.overview) {
    return [
      {
        id: "fallback-01",
        code: "01",
        label: "OVERVIEW",
        title: fallbackProject.title,
        html: `<p>${fallbackProject.overview}</p>`,
      },
    ];
  }

  return sections;
}

function inferRole(repo: GitHubRepo, fallback?: Project): string {
  if (fallback?.role?.trim()) return fallback.role.trim();
  const topics = repo.topics ?? [];
  if (topics.some((t) => ["design", "ui", "ux", "3d", "shader"].includes(t))) {
    return "Design & Desenvolvimento";
  }
  return "Autor / Desenvolvedor";
}

function buildArchitecture(
  repo: GitHubRepo,
  readme: string | null,
  fallback?: Project
): ProjectArchitecture[] {
  if (fallback?.architecture?.length) return fallback.architecture;

  const items: ProjectArchitecture[] = [];
  const flowSteps = readme
    ? extractListItems(readme, [
        "fluxo de funcionamento",
        "arquitetura e infraestrutura",
      ])
    : [];

  if (flowSteps.length > 0) {
    flowSteps.slice(0, 4).forEach((step, idx) => {
      items.push({
        name: `Etapa ${idx + 1}`,
        responsibility: step,
      });
    });
  } else {
    if (repo.language) {
      items.push({
        name: repo.language,
        responsibility: "Linguagem principal da implementação no repositório.",
      });
    }
    if (repo.topics?.length) {
      items.push({
        name: repo.topics.slice(0, 4).join(", "),
        responsibility: "Tópicos e stack associada ao projeto.",
      });
    }
    items.push({
      name: `Git (${repo.default_branch ?? "main"})`,
      responsibility: "Controle de versão e histórico do código.",
    });
  }

  return items;
}

function buildDecisions(
  repo: GitHubRepo,
  readme: string | null,
  status: ProjectStatus,
  fallback?: Project
): string[] {
  if (fallback?.decisions?.length) return fallback.decisions;

  const decisions: string[] = [];
  const features = readme ? extractListItems(readme, ["funcionalidades"]) : [];
  const security = readme
    ? extractSectionText(readme, ["segurança", "seguranca"])
    : null;

  if (features.length > 0) {
    decisions.push(...features.slice(0, 3));
  } else {
    decisions.push(`Status definido como "${status}" para o projeto.`);
  }

  if (security) {
    decisions.push(`Segurança: ${security}`);
  }

  if (repo.homepage) {
    decisions.push(`Aplicação publicada ou referenciada em ${repo.homepage}.`);
  }

  return decisions;
}

function fetchRawReposCached(
  username: string
): Promise<{ repos: GitHubRepo[]; status: number }> {
  const key = username.toLowerCase();
  const existing = reposRequestCache.get(key);
  if (existing) return existing;

  const request = (async () => {
    try {
      const url = `https://api.github.com/users/${encodeURIComponent(
        username
      )}/repos?per_page=100&sort=pushed`;

      const res = await fetch(url, {
        headers: getGitHubHeaders("application/vnd.github+json"),
        cache: "force-cache",
      });

      if (!res.ok) {
        const remaining = res.headers.get("x-ratelimit-remaining");
        console.warn(
          `[github] Falha ao buscar repos de "${username}": status ${res.status} (remaining: ${remaining ?? "n/a"})`
        );
        return { repos: [], status: res.status };
      }

      const data: unknown = await res.json();
      if (!Array.isArray(data)) {
        return { repos: [], status: 500 };
      }

      return { repos: data as GitHubRepo[], status: res.status };
    } catch (err) {
      console.warn("[github] Erro de rede ao consultar API:", err);
      return { repos: [], status: 0 };
    }
  })();

  reposRequestCache.set(key, request);
  return request;
}

function fetchRepoReadmeCached(
  username: string,
  repoName: string,
  branch = "main"
): Promise<string | null> {
  const key = `${username.toLowerCase()}/${repoName.toLowerCase()}`;
  const existing = readmeRequestCache.get(key);
  if (existing) return existing;

  const request = (async () => {
    try {
      const res = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(
          username
        )}/${encodeURIComponent(repoName)}/readme`,
        {
          headers: getGitHubHeaders("application/vnd.github.html+json"),
          cache: "force-cache",
        }
      );
      if (!res.ok) return null;
      const rawHtml = await res.text();
      const filtered = filterReadmeHtml(rawHtml, username, repoName, branch);
      return filtered || null;
    } catch {
      return null;
    }
  })();

  readmeRequestCache.set(key, request);
  return request;
}

function mapRepoToProject(
  repo: GitHubRepo,
  index: number,
  readme: string | null,
  fallback?: Project
): EnrichedProject {
  const status = fallback?.status ?? mapStatus(repo);
  const title = fallback?.title?.trim() || formatTitleFromSlug(repo.name);
  const updatedAt = repo.pushed_at ?? repo.updated_at;
  const year = fallback?.year?.trim() || String(new Date(updatedAt).getFullYear());

  const aboutSection = readme
    ? extractSectionText(readme, [
        "sobre o projeto",
        "project overview",
        "overview",
      ])
    : null;
  const readmePlain = readme ? htmlToPlainText(readme) : "";

  const summary =
    fallback?.summary?.trim() ||
    repo.description?.trim() ||
    aboutSection?.slice(0, 180) ||
    readmePlain.slice(0, 180) ||
    `Projeto ${title} desenvolvido em ${repo.language ?? "código"}.`;

  const fallbackText = `${summary} Repositório ${repo.full_name}.`;
  const description =
    fallback?.description?.trim() || readme || aboutSection || fallbackText;
  const overview = aboutSection || fallback?.overview?.trim() || fallbackText;

  const challenge =
    fallback?.challenge?.trim() ||
    (readme
      ? extractSectionText(readme, ["desafios", "desafio", "challenge"])
      : null) ||
    `Estruturar ${title} com separação de responsabilidades e manutenção contínua.`;

  const solution =
    fallback?.solution?.trim() ||
    (readme
      ? extractSectionText(readme, [
          "solução",
          "solucao",
          "arquitetura e infraestrutura",
          "solution",
        ])
      : null) ||
    `Implementação em ${repo.language ?? "múltiplas tecnologias"} no repositório ${repo.full_name}.`;

  const readmeTechs = readme
    ? extractListItems(readme, ["tecnologias utilizadas"])
    : [];
  const technologies = Array.from(
    new Set([
      ...(fallback?.technologies ?? []),
      ...(repo.language ? [repo.language] : []),
      ...(repo.topics ?? []),
      ...readmeTechs,
    ])
  );

  const links =
    fallback?.links && fallback.links.length > 0
      ? fallback.links
      : [
          { label: "Repository", href: repo.html_url, external: true },
          ...(repo.homepage
            ? [{ label: "Homepage", href: repo.homepage, external: true }]
            : []),
        ];

  const statusText = readme
    ? extractSectionText(readme, ["status do projeto"])
    : null;
  const formattedDate = new Date(updatedAt).toLocaleDateString("pt-BR");
  const currentState =
    fallback?.currentState?.trim() ||
    statusText ||
    `Atualizado em ${formattedDate} (${status}).`;

  const readmeSections = buildReadmeSections(readme, fallback);

  return {
    id: fallback?.id ?? String(repo.id),
    slug: fallback?.slug ?? repo.name,
    title,
    category: fallback?.category?.trim() || mapCategory(repo),
    status,
    year,
    summary,
    description,
    role: inferRole(repo, fallback),
    technologies,
    featured:
      Boolean(repo.topics?.includes("featured")) || Boolean(fallback?.featured),
    visual: fallback?.visual ?? VISUALS[index % VISUALS.length],
    cover: fallback?.cover,
    overview,
    overviewHtml: readme ?? undefined,
    readmeSections,
    challenge,
    solution,
    architecture: buildArchitecture(repo, readme, fallback),
    decisions: buildDecisions(repo, readme, status, fallback),
    currentState,
    gallery: fallback?.gallery,
    links,
  };
}

export async function fetchGitHubRepos({
  username,
  topic,
  includeReadme = false,
  limit,
  fallbackProjects = [],
}: FetchGitHubReposOptions): Promise<Project[]> {
  const fallbackByKey = new Map<string, Project>();
  for (const project of fallbackProjects) {
    fallbackByKey.set(project.slug.toLowerCase(), project);
  }

  const { repos, status } = await fetchRawReposCached(username);
  if (status !== 200 || repos.length === 0) {
    return limit ? fallbackProjects.slice(0, limit) : fallbackProjects;
  }

  const filtered = repos.filter((repo) => {
    if (repo.fork || repo.archived) return false;
    if (topic && !repo.topics?.includes(topic)) return false;
    return true;
  });

  const sliced = limit ? filtered.slice(0, limit) : filtered;

  return Promise.all(
    sliced.map(async (repo, index) => {
      const readme = includeReadme
        ? await fetchRepoReadmeCached(
            username,
            repo.name,
            repo.default_branch ?? "main"
          )
        : null;

      return mapRepoToProject(
        repo,
        index,
        readme,
        fallbackByKey.get(repo.name.toLowerCase())
      );
    })
  );
}

export async function fetchGitHubProjectBySlug({
  username,
  slug,
  topic,
  fallbackProjects = [],
}: FetchGitHubProjectBySlugOptions): Promise<Project | null> {
  const normalizedSlug = decodeURIComponent(slug).toLowerCase();
  const fallback = fallbackProjects.find(
    (project) => project.slug.toLowerCase() === normalizedSlug
  );

  const { repos, status } = await fetchRawReposCached(username);
  if (status !== 200 || repos.length === 0) {
    return fallback ?? null;
  }

  const filtered = repos.filter((repo) => {
    if (repo.fork || repo.archived) return false;
    if (topic && !repo.topics?.includes(topic)) return false;
    return true;
  });

  const index = filtered.findIndex(
    (repo) => repo.name.toLowerCase() === normalizedSlug
  );

  if (index === -1) {
    return fallback ?? null;
  }

  const repo = filtered[index];
  const readme = await fetchRepoReadmeCached(
    username,
    repo.name,
    repo.default_branch ?? "main"
  );

  return mapRepoToProject(repo, index, readme, fallback);
}