
import Image from "next/image";
import type { CSSProperties } from "react";

import type { Project as Projeto } from "@/types/project";

interface PropriedadesArteProjeto {
  projeto: Projeto;
}

interface TemaArteProjeto {
  fundo: string;
  acento: string;
}

const temasArteProjeto = {
  amber: {
    fundo: `
      radial-gradient(
        circle at 55% 45%,
        color-mix(in srgb, var(--color-industrial-amber) 30%, var(--color-graphite)) 0%,
        var(--color-graphite) 48%,
        var(--color-obsidian) 100%
      )
    `,
    acento: "var(--color-industrial-amber)",
  },

  steel: {
    fundo: `
      radial-gradient(
        circle at 55% 45%,
        color-mix(in srgb, var(--color-signal-blue) 28%, var(--color-graphite)) 0%,
        var(--color-graphite) 48%,
        var(--color-obsidian) 100%
      )
    `,
    acento: "var(--color-signal-blue)",
  },

  copper: {
    fundo: `
      radial-gradient(
        circle at 55% 45%,
        color-mix(in srgb, var(--color-oxidized-copper) 35%, var(--color-graphite)) 0%,
        color-mix(in srgb, var(--color-dark-red, #702D2A) 25%, var(--color-graphite)) 48%,
        var(--color-obsidian) 100%
      )
    `,
    acento: "var(--color-oxidized-copper)",
  },
} satisfies Record<Projeto["visual"], TemaArteProjeto>;

export default function ArteProjeto({
  projeto,
}: PropriedadesArteProjeto) {
  const tema = temasArteProjeto[projeto.visual] ?? temasArteProjeto.amber;

  const rotuloCategoria = (
    projeto.category || "REPOSITORY"
  ).toUpperCase();

  const propriedadesTema = {
    "--arte-projeto-fundo": tema.fundo,
    "--arte-projeto-acento": tema.acento,
  } as CSSProperties;

  return (
    <div
      className="arte-projeto"
      style={propriedadesTema}
    >
      {/* CAPA DO PROJETO */}
      {projeto.cover ? (
        <Image
          src={projeto.cover}
          alt={`Imagem do projeto ${projeto.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="arte-projeto__imagem"
        />
      ) : (
        <div
          aria-hidden="true"
          className="arte-projeto__sem-capa"
        >
          <svg
            viewBox="0 0 100 100"
            className="arte-projeto__simbolo"
            fill="none"
          >
            <line
              x1="16"
              y1="16"
              x2="84"
              y2="84"
              stroke="currentColor"
              strokeWidth="1.25"
            />

            <line
              x1="84"
              y1="16"
              x2="16"
              y2="84"
              stroke="currentColor"
              strokeWidth="1.25"
            />
          </svg>
        </div>
      )}

      {/* METADADOS DO PROJETO */}
      <div className="arte-projeto__metadados">
        <span className="arte-projeto__categoria">
          {rotuloCategoria}
        </span>

        <span className="arte-projeto__ano">
          {projeto.year}
        </span>
      </div>
    </div>
  );
}
