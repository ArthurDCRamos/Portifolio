
"use client";

import { useEffect, useState } from "react";

import {
  buscarContribuicoesGithub,
  type DiaContribuicao,
} from "@/lib/github/contribuicoes";

// ============================================================
// PROPRIEDADES
// ============================================================

interface PropriedadesCalendarioHero {
  usuario?: string;
}

interface EstadoCalendario {
  usuario: string;
  dias: DiaContribuicao[];
  total: number;
  carregando: boolean;
}

// ============================================================
// CALENDARIO DE CONTRIBUICOES
// ============================================================

export function CalendarioHero({
  usuario = "ArthurDCRamos",
}: PropriedadesCalendarioHero) {
  const [estado, definirEstado] = useState<EstadoCalendario>({
    usuario,
    dias: [],
    total: 0,
    carregando: true,
  });

  useEffect(() => {
    let componenteAtivo = true;

    async function carregarContribuicoes() {
      try {
        const dados = await buscarContribuicoesGithub(usuario);

        if (!componenteAtivo) return;

        definirEstado({
          usuario,
          dias: dados.dias,
          total: dados.total,
          carregando: false,
        });
      } catch {
        if (!componenteAtivo) return;

        definirEstado({
          usuario,
          dias: [],
          total: 0,
          carregando: false,
        });
      }
    }

    void carregarContribuicoes();

    return () => {
      componenteAtivo = false;
    };
  }, [usuario]);

  // Evita exibir dados de um usuário anterior durante a nova busca.
  const estadoAtual = estado.usuario === usuario;

  const carregando = !estadoAtual || estado.carregando;
  const dias = estadoAtual ? estado.dias : [];
  const total = estadoAtual ? estado.total : 0;

  return (
    <div
      className="calendario-hero"
      aria-label={`Contribuições do GitHub de ${usuario}`}
    >
      {/* CABECALHO */}
      <div className="calendario-hero__cabecalho">
        <span className="calendario-hero__identificacao">
          <span className="calendario-hero__indicador" />
          GIT.CAL // {usuario.toUpperCase()}
        </span>

        <span className="calendario-hero__total">
          {carregando ? "SYNC..." : `${total} / 1Y`}
        </span>
      </div>

      {/* GRADE DE CONTRIBUICOES */}
      <div className="calendario-hero__area-grade">
        {carregando ? (
          <div
            aria-hidden="true"
            className="calendario-hero__grade"
          >
            {Array.from({ length: 140 }, (_, indice) => (
              <span
                key={indice}
                className="calendario-hero__celula calendario-hero__celula--carregando"
              />
            ))}
          </div>
        ) : (
          <div
            role="img"
            aria-label={`${total} contribuições registradas no último ano`}
            className="calendario-hero__grade"
          >
            {dias.map((dia) => (
              <span
                key={dia.data}
                title={`${dia.data}: ${dia.quantidade} contribuições`}
                className={`calendario-hero__celula calendario-hero__celula--nivel-${dia.nivel}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
