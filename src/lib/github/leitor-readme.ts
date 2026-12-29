
import type { Project } from "@/types/project";
import type { ReadmeSection } from "./tipos";

// ============================================================
// TIPOS INTERNOS
// ============================================================

interface BlocoReadme {
  titulo: string;
  html: string;
  textoNormalizado: string;
}

// ============================================================
// CONVERSAO HTML / TEXTO
// ============================================================

export function converterHtmlParaTexto(html: string): string {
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

// ============================================================
// RESOLUCAO DE URLS DOS RECURSOS
// ============================================================

function resolverUrlsRelativas(
  html: string,
  usuario: string,
  nomeRepositorio: string,
  branch = "main"
): string {
  const baseRaw = `https://raw.githubusercontent.com/${encodeURIComponent(
    usuario
  )}/${encodeURIComponent(nomeRepositorio)}/${encodeURIComponent(branch)}/`;

  return html.replace(
    /(<img[^>]*\ssrc=["'])(?!https?:\/\/|data:|\/)([^"']+)(["'][^>]*>)/gi,
    (
      _correspondencia,
      prefixo: string,
      caminhoRelativo: string,
      sufixo: string
    ) => {
      const caminhoLimpo = caminhoRelativo.replace(/^\.?\//, "");
      return `${prefixo}${baseRaw}${caminhoLimpo}${sufixo}`;
    }
  );
}

// ============================================================
// FILTRAGEM DO HTML DO README
// ============================================================

export function filtrarHtmlReadme(
  html: string,
  usuario: string,
  nomeRepositorio: string,
  branch = "main"
): string {
  const htmlSemElementosPerigosos = html
    .replace(
      /<(script|style|iframe|object|embed)[^>]*>[\s\S]*?<\/\1>/gi,
      ""
    )
    .replace(/<a[^>]*>\s*<\/a>/gi, "")
    .trim();

  return resolverUrlsRelativas(
    htmlSemElementosPerigosos,
    usuario,
    nomeRepositorio,
    branch
  );
}

// ============================================================
// EXTRACAO DE TEXTO POR SECAO
// ============================================================

export function extrairTextoSecao(
  html: string,
  titulos: string[]
): string | null {
  const titulosEscapados = titulos.map((titulo) =>
    titulo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );

  const padrao = titulosEscapados.join("|");

  const regex = new RegExp(
    `<h[1-4][^>]*>\\s*(?:${padrao})\\s*<\\/h[1-4]>([\\s\\S]*?)(?=<h[1-4][^>]*>|$)`,
    "i"
  );

  const correspondencia = html.match(regex);

  if (!correspondencia?.[1]) return null;

  const texto = converterHtmlParaTexto(correspondencia[1]);

  return texto || null;
}

// ============================================================
// EXTRACAO DE LISTAS
// ============================================================

export function extrairItensLista(
  html: string,
  titulos: string[]
): string[] {
  const titulosEscapados = titulos.map((titulo) =>
    titulo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );

  const padrao = titulosEscapados.join("|");

  const regexSecao = new RegExp(
    `<h[1-4][^>]*>\\s*(?:${padrao})\\s*<\\/h[1-4]>([\\s\\S]*?)(?=<h[1-4][^>]*>|$)`,
    "i"
  );

  const correspondencia = html.match(regexSecao);

  if (!correspondencia?.[1]) return [];

  const itens: string[] = [];
  const regexItem = /<li[^>]*>([\s\S]*?)<\/li>/gi;

  let correspondenciaItem: RegExpExecArray | null;

  while (
    (correspondenciaItem = regexItem.exec(correspondencia[1])) !== null
  ) {
    const textoLimpo = converterHtmlParaTexto(correspondenciaItem[1]);

    if (textoLimpo) {
      itens.push(textoLimpo);
    }
  }

  return itens;
}

// ============================================================
// DIVISAO DO README EM BLOCOS
// ============================================================

function dividirReadmeEmBlocos(html: string): BlocoReadme[] {
  const regexTitulos = /<h([1-4])[^>]*>([\s\S]*?)<\/h\1>/gi;
  const correspondencias = Array.from(html.matchAll(regexTitulos));

  if (correspondencias.length === 0) {
    const htmlLimpo = html.trim();

    if (!htmlLimpo) return [];

    return [
      {
        titulo: "Overview",
        html: htmlLimpo,
        textoNormalizado: converterHtmlParaTexto(htmlLimpo).toLowerCase(),
      },
    ];
  }

  const blocos: BlocoReadme[] = [];

  for (let indice = 0; indice < correspondencias.length; indice++) {
    const atual = correspondencias[indice];
    const proximo = correspondencias[indice + 1];

    const inicioConteudo = (atual.index ?? 0) + atual[0].length;
    const fimConteudo = proximo?.index ?? html.length;

    const titulo =
      converterHtmlParaTexto(atual[2]) || `Section ${indice + 1}`;

    const htmlCorpo = html.slice(inicioConteudo, fimConteudo).trim();

    if (!htmlCorpo) continue;

    blocos.push({
      titulo,
      html: htmlCorpo,
      textoNormalizado: `${titulo} ${converterHtmlParaTexto(
        htmlCorpo
      )}`.toLowerCase(),
    });
  }

  return blocos;
}

// ============================================================
// CONSTRUCAO DAS SECOES DO README
// ============================================================

export function construirSecoesReadme(
  htmlReadme: string | null,
  projetoAlternativo?: Project
): ReadmeSection[] {
  if (!htmlReadme) return [];

  const blocos = dividirReadmeEmBlocos(htmlReadme);

  if (blocos.length === 0) return [];

  const regras: Array<{
    codigo: string;
    rotulo: string;
    palavrasChave: string[];
  }> = [
    {
      codigo: "01",
      rotulo: "OVERVIEW",
      palavrasChave: [
        "sobre o projeto",
        "project overview",
        "overview",
        "objetivo",
      ],
    },
    {
      codigo: "02",
      rotulo: "CHALLENGE",
      palavrasChave: [
        "desafios",
        "desafio",
        "challenge",
        "limitações",
        "limitacoes",
      ],
    },
    {
      codigo: "03",
      rotulo: "SOLUTION",
      palavrasChave: [
        "solução",
        "solucao",
        "como funciona",
        "como a coleta funciona",
        "arquitetura",
        "solution",
      ],
    },
    {
      codigo: "04",
      rotulo: "STRUCTURE",
      palavrasChave: [
        "estrutura",
        "funcionalidades",
        "tecnologias",
        "instalação",
        "instalacao",
      ],
    },
  ];

  const indicesUtilizados = new Set<number>();
  const secoes: ReadmeSection[] = [];

  for (const regra of regras) {
    const indiceEncontrado = blocos.findIndex(
      (bloco, indice) =>
        !indicesUtilizados.has(indice) &&
        regra.palavrasChave.some((palavra) =>
          bloco.textoNormalizado.includes(palavra)
        )
    );

    if (indiceEncontrado !== -1) {
      indicesUtilizados.add(indiceEncontrado);

      const bloco = blocos[indiceEncontrado];

      secoes.push({
        id: `${regra.codigo}-${indiceEncontrado}`,
        code: regra.codigo,
        label: regra.rotulo,
        title: bloco.titulo,
        html: bloco.html,
      });
    }
  }

  blocos.forEach((bloco, indice) => {
    if (indicesUtilizados.has(indice)) return;

    const proximoNumero = String(secoes.length + 1).padStart(2, "0");

    secoes.push({
      id: `extra-${indice}`,
      code: proximoNumero,
      label: "README",
      title: bloco.titulo,
      html: bloco.html,
    });
  });

  if (secoes.length === 0 && projetoAlternativo?.overview) {
    return [
      {
        id: "fallback-01",
        code: "01",
        label: "OVERVIEW",
        title: projetoAlternativo.title,
        html: `<p>${projetoAlternativo.overview}</p>`,
      },
    ];
  }

  return secoes;
}
