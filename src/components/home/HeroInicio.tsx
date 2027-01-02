
import Link from "next/link";

import SceneLoader from "@/components/experience/SceneLoader";

import { CalendarioHero  } from "./CalendarioHero";
import { dadosHeroInicio } from "./dados-hero-inicio";

export default function HeroInicio() {
  const {
    identificacao,
    nome,
    descricao,
    usuarioCalendario,
    acoes,
    rodape,
  } = dadosHeroInicio;

  return (
    <section className="site-snap-section presentation-section relative isolate overflow-hidden pt-[calc(var(--site-header-h,4.5rem)+0.75rem)]">

      {/* CENA 3D */}

      <div className="absolute inset-0 z-0">
        <SceneLoader />
      </div>

      {/* CAMADA DE CONTRASTE */}

      <div
        aria-hidden="true"
        className="
          camada-contraste
          pointer-events-none
          absolute inset-0 z-[1]
        "
      />

      {/* LINHAS DE VARREDURA */}

      <div
        aria-hidden="true"
        className="
          linhas-varredura
          pointer-events-none
          absolute inset-0 z-[2]
        "
      />

      {/* GRADE EDITORIAL */}

      <div
        className="
          portfolio-grid
          relative z-10
          h-full
          grid-cols-4
          grid-rows-[minmax(0,1fr)_auto]
          md:grid-cols-8
          lg:grid-cols-12
          py-7 md:py-9 lg:py-10
        "
      >

        {/* PAINEL PRINCIPAL */}

        <div
          className="
            col-span-4
            md:col-span-5
            lg:col-span-5
            row-start-1
            self-start
          "
        >

          <div
            className="
              relative
              border border-industrial-amber/40
              bg-obsidian/55
              shadow-[8px_8px_0_rgba(0,0,0,0.45)]
            "
          >

            {/* CANTONEIRAS */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[2px] -top-[2px] h-2.5 w-2.5 border-l-2 border-t-2 border-amber-light"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-[2px] -top-[2px] h-2.5 w-2.5 border-r-2 border-t-2 border-amber-light"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[2px] -bottom-[2px] h-2.5 w-2.5 border-b-2 border-l-2 border-amber-light"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-[2px] -bottom-[2px] h-2.5 w-2.5 border-b-2 border-r-2 border-amber-light"
            />

            {/* CABECALHO DO PAINEL */}

            <div className="flex min-h-8 items-start justify-between gap-3">

              <span
                className="
                  -ml-px -mt-px
                  inline-flex w-fit
                  shrink
                  bg-industrial-amber
                  px-6 py-2
                  font-mono
                  text-[9px]
                  leading-none
                  tracking-widest
                  text-obsidian
                "
              >
                {identificacao.rotulo}
              </span>

              <span
                className="
                  shrink-0
                  px-3 pt-2
                  font-mono
                  text-[9px]
                  tracking-wider
                  text-machine-grey
                  brilho-sutil
                "
              >
                {identificacao.codigo}
              </span>

            </div>

            {/* CONTEUDO PRINCIPAL */}

            <div className="@container terminal-cell flex flex-col gap-3.5">

              <h1
                className="
                  brilho-titulo
                  w-full whitespace-nowrap
                  font-display font-medium
                  leading-[1.18]
                  tracking-[-0.03em]
                  text-warm-ash
                  text-[clamp(1.5rem,3.1vw,4.75rem)]
                "
              >
                {nome}
              </h1>

              <p
                className="
                  brilho-texto
                  max-w-full
                  font-sans
                  text-sm leading-7
                  text-warm-ash/60
                "
              >
                {descricao}
              </p>

              <CalendarioHero  usuario={usuarioCalendario} />

            </div>

            {/* ACOES DO PAINEL */}

            <div className="grid grid-cols-2 border-t border-industrial-amber/40">

              <Link
                href={acoes.projetos.endereco}
                style={{
                  clipPath:
                    "polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)",
                }}
                className="
                  flex items-center justify-between
                  border-r border-industrial-amber/40
                  px-5 py-4 md:px-7
                  font-mono text-[10px]
                  tracking-wider
                  text-obsidian
                  bg-industrial-amber
                  transition-colors
                  hover:bg-amber-light
                "
              >
                {acoes.projetos.rotulo}
                <span>↗</span>
              </Link>

              <Link
                href={acoes.sobre.endereco}
                className="
                  link-brilho-ambar
                  flex items-center justify-between
                  px-5 py-4 md:px-7
                  font-mono text-[10px]
                  tracking-wider
                  text-warm-ash/65
                  transition-colors
                  hover:text-industrial-amber
                  hover:bg-graphite/50
                "
              >
                {acoes.sobre.rotulo}
                <span>↗</span>
              </Link>

            </div>

          </div>

        </div>

        {/* RODAPE EDITORIAL */}

        <div
          className="
            col-span-4
            md:col-span-8
            lg:col-span-12
            row-start-2
            grid grid-cols-2
            md:grid-cols-3
            border border-machine-grey/25
            bg-obsidian/80
            backdrop-blur-xs
            shadow-[8px_8px_0_rgba(0,0,0,0.40)]
          "
        >

          {/* COPYRIGHT */}

          <div className="terminal-cell terminal-divider-y flex items-center">
            <span className="terminal-meta brilho-sutil">
              {rodape.copyright}
            </span>
          </div>

          {/* AREAS */}

          <div className="terminal-cell md:terminal-divider-y flex items-center">
            <span
              className="
                brilho-sutil
                font-mono text-[9px]
                tracking-wider
                text-warm-ash/50
              "
            >
              {rodape.areas}
            </span>
          </div>

          {/* STATUS */}

          <div className="hidden md:flex items-center justify-end terminal-cell">
            <span className="terminal-status brilho-verde text-signal-green">
              <span className="h-1.5 w-1.5 bg-signal-green" />
              {rodape.status}
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}
