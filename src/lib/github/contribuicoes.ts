
/* =========================================================
   TIPOS DE CONTRIBUICAO
========================================================= */

export interface DiaContribuicao {
  data: string;
  quantidade: number;
  nivel: 0 | 1 | 2 | 3 | 4;
}

interface RespostaContribuicoesGithub {
  total?: {
    lastYear?: number;
  };

  contributions?: Array<{
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
  }>;
}

/* =========================================================
   BUSCA DE CONTRIBUICOES
========================================================= */

export async function buscarContribuicoesGithub(
  usuario: string,
): Promise<{
  dias: DiaContribuicao[];
  total: number;
}> {
  const resposta = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(usuario)}?y=last`,
  );

  if (!resposta.ok) {
    throw new Error(
      `Falha ao consultar contribuições do GitHub: HTTP ${resposta.status}`,
    );
  }

  const dados =
    (await resposta.json()) as RespostaContribuicoesGithub;

  const dias = (dados.contributions ?? [])
    .slice(-364)
    .map((contribuicao) => ({
      data: contribuicao.date,
      quantidade: contribuicao.count,
      nivel: contribuicao.level,
    }));

  return {
    dias,
    total: dados.total?.lastYear ?? 0,
  };
}
