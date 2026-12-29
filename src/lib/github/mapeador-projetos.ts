
import type {
  Project,
  ProjectArchitecture,
  ProjectStatus,
  ProjectVisual,
} from "@/types/project";

import type {
  EnrichedProject,
  GitHubRepo,
} from "./tipos";

import {
  construirSecoesReadme,
  extrairItensLista,
  extrairTextoSecao,
  converterHtmlParaTexto,
} from "./leitor-readme";

// ============================================================
// CONFIGURACAO VISUAL
// ============================================================

const temasVisuais: ProjectVisual[] = [
  "amber",
  "steel",
  "copper",
];

// ============================================================
// MAPEAMENTO DE STATUS
// ============================================================

function mapearStatusRepositorio(repo: GitHubRepo): ProjectStatus {
  if (
    repo.topics?.includes("experimental") ||
    repo.topics?.includes("wip")
  ) {
    return "experimental";
  }

  if (repo.topics?.includes("in-progress")) {
    return "in-progress";
  }

  return "completed";
}

// ============================================================
// FORMATACAO DE TITULO
// ============================================================

function formatarTituloSlug(valor: string): string {
  return valor
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (caractere) => caractere.toUpperCase());
}

// ============================================================
// MAPEAMENTO DE CATEGORIA
// ============================================================

function mapearCategoria(repo: GitHubRepo): string {
  if (repo.topics?.length) {
    return formatarTituloSlug(repo.topics[0]);
  }

  return repo.language ?? "Repository";
}

// ============================================================
// IDENTIFICACAO DA FUNCAO DO PROJETO
// ============================================================

function inferirFuncaoProjeto(
  repo: GitHubRepo,
  projetoAlternativo?: Project
): string {
  if (projetoAlternativo?.role?.trim()) {
    return projetoAlternativo.role.trim();
  }

  const topicos = repo.topics ?? [];

  if (
    topicos.some((topico) =>
      ["design", "ui", "ux", "3d", "shader"].includes(topico)
    )
  ) {
    return "Design & Desenvolvimento";
  }

  return "Autor / Desenvolvedor";
}

// ============================================================
// CONSTRUCAO DA ARQUITETURA
// ============================================================

function construirArquitetura(
  repo: GitHubRepo,
  readme: string | null,
  projetoAlternativo?: Project
): ProjectArchitecture[] {
  if (projetoAlternativo?.architecture?.length) {
    return projetoAlternativo.architecture;
  }

  const itens: ProjectArchitecture[] = [];

  const etapasFluxo = readme
    ? extrairItensLista(readme, [
        "fluxo de funcionamento",
        "arquitetura e infraestrutura",
      ])
    : [];

  if (etapasFluxo.length > 0) {
    etapasFluxo.slice(0, 4).forEach((etapa, indice) => {
      itens.push({
        name: `Etapa ${indice + 1}`,
        responsibility: etapa,
      });
    });
  } else {
    if (repo.language) {
      itens.push({
        name: repo.language,
        responsibility:
          "Linguagem principal da implementação no repositório.",
      });
    }

    if (repo.topics?.length) {
      itens.push({
        name: repo.topics.slice(0, 4).join(", "),
        responsibility: "Tópicos e stack associada ao projeto.",
      });
    }

    itens.push({
      name: `Git (${repo.default_branch ?? "main"})`,
      responsibility: "Controle de versão e histórico do código.",
    });
  }

  return itens;
}

// ============================================================
// CONSTRUCAO DAS DECISOES
// ============================================================

function construirDecisoes(
  repo: GitHubRepo,
  readme: string | null,
  status: ProjectStatus,
  projetoAlternativo?: Project
): string[] {
  if (projetoAlternativo?.decisions?.length) {
    return projetoAlternativo.decisions;
  }

  const decisoes: string[] = [];

  const funcionalidades = readme
    ? extrairItensLista(readme, ["funcionalidades"])
    : [];

  const seguranca = readme
    ? extrairTextoSecao(readme, ["segurança", "seguranca"])
    : null;

  if (funcionalidades.length > 0) {
    decisoes.push(...funcionalidades.slice(0, 3));
  } else {
    decisoes.push(`Status definido como "${status}" para o projeto.`);
  }

  if (seguranca) {
    decisoes.push(`Segurança: ${seguranca}`);
  }

  if (repo.homepage) {
    decisoes.push(
      `Aplicação publicada ou referenciada em ${repo.homepage}.`
    );
  }

  return decisoes;
}

// ============================================================
// TRANSFORMACAO DE REPOSITORIO EM PROJETO
// ============================================================

export function mapearRepositorioParaProjeto(
  repo: GitHubRepo,
  indice: number,
  readme: string | null,
  projetoAlternativo?: Project
): EnrichedProject {
  const status = projetoAlternativo?.status ?? mapearStatusRepositorio(repo);

  const titulo =
    projetoAlternativo?.title?.trim() ||
    formatarTituloSlug(repo.name);

  const dataAtualizacao = repo.pushed_at ?? repo.updated_at;

  const ano =
    projetoAlternativo?.year?.trim() ||
    String(new Date(dataAtualizacao).getFullYear());

  // ----------------------------------------------------------
  // INFORMACOES GERAIS
  // ----------------------------------------------------------

  const secaoSobre = readme
    ? extrairTextoSecao(readme, [
        "sobre o projeto",
        "project overview",
        "overview",
      ])
    : null;

  const textoReadme = readme
    ? converterHtmlParaTexto(readme)
    : "";

  const resumo =
    projetoAlternativo?.summary?.trim() ||
    repo.description?.trim() ||
    secaoSobre?.slice(0, 180) ||
    textoReadme.slice(0, 180) ||
    `Projeto ${titulo} desenvolvido em ${repo.language ?? "código"}.`;

  const textoAlternativo = `${resumo} Repositório ${repo.full_name}.`;

  const descricao =
    projetoAlternativo?.description?.trim() ||
    readme ||
    secaoSobre ||
    textoAlternativo;

  const visaoGeral =
    secaoSobre ||
    projetoAlternativo?.overview?.trim() ||
    textoAlternativo;

  // ----------------------------------------------------------
  // DESAFIO E SOLUCAO
  // ----------------------------------------------------------

  const desafio =
    projetoAlternativo?.challenge?.trim() ||
    (readme
      ? extrairTextoSecao(readme, [
          "desafios",
          "desafio",
          "challenge",
        ])
      : null) ||
    `Estruturar ${titulo} com separação de responsabilidades e manutenção contínua.`;

  const solucao =
    projetoAlternativo?.solution?.trim() ||
    (readme
      ? extrairTextoSecao(readme, [
          "solução",
          "solucao",
          "arquitetura e infraestrutura",
          "solution",
        ])
      : null) ||
    `Implementação em ${repo.language ?? "múltiplas tecnologias"} no repositório ${repo.full_name}.`;

  // ----------------------------------------------------------
  // TECNOLOGIAS
  // ----------------------------------------------------------

  const tecnologiasReadme = readme
    ? extrairItensLista(readme, ["tecnologias utilizadas"])
    : [];

  const tecnologias = Array.from(
    new Set([
      ...(projetoAlternativo?.technologies ?? []),
      ...(repo.language ? [repo.language] : []),
      ...(repo.topics ?? []),
      ...tecnologiasReadme,
    ])
  );

  // ----------------------------------------------------------
  // LINKS
  // ----------------------------------------------------------

  const links =
    projetoAlternativo?.links && projetoAlternativo.links.length > 0
      ? projetoAlternativo.links
      : [
          {
            label: "Repository",
            href: repo.html_url,
            external: true,
          },
          ...(repo.homepage
            ? [
                {
                  label: "Homepage",
                  href: repo.homepage,
                  external: true,
                },
              ]
            : []),
        ];

  // ----------------------------------------------------------
  // ESTADO ATUAL
  // ----------------------------------------------------------

  const textoStatus = readme
    ? extrairTextoSecao(readme, ["status do projeto"])
    : null;

  const dataFormatada = new Date(dataAtualizacao).toLocaleDateString(
    "pt-BR"
  );

  const estadoAtual =
    projetoAlternativo?.currentState?.trim() ||
    textoStatus ||
    `Atualizado em ${dataFormatada} (${status}).`;

  // ----------------------------------------------------------
  // SECOES DO README
  // ----------------------------------------------------------

  const secoesReadme = construirSecoesReadme(
    readme,
    projetoAlternativo
  );

  // ----------------------------------------------------------
  // RESULTADO
  // ----------------------------------------------------------

  return {
    id: projetoAlternativo?.id ?? String(repo.id),
    slug: projetoAlternativo?.slug ?? repo.name,
    title: titulo,
    category: projetoAlternativo?.category?.trim() || mapearCategoria(repo),
    status,
    year: ano,
    summary: resumo,
    description: descricao,
    role: inferirFuncaoProjeto(repo, projetoAlternativo),
    technologies: tecnologias,
    featured:
      Boolean(repo.topics?.includes("featured")) ||
      Boolean(projetoAlternativo?.featured),
    visual:
      projetoAlternativo?.visual ??
      temasVisuais[indice % temasVisuais.length],
    cover: projetoAlternativo?.cover,
    overview: visaoGeral,
    overviewHtml: readme ?? undefined,
    readmeSections: secoesReadme,
    challenge: desafio,
    solution: solucao,
    architecture: construirArquitetura(
      repo,
      readme,
      projetoAlternativo
    ),
    decisions: construirDecisoes(
      repo,
      readme,
      status,
      projetoAlternativo
    ),
    currentState: estadoAtual,
    gallery: projetoAlternativo?.gallery,
    links,
  };
}
