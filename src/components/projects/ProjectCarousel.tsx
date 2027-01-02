
"use client";

import { useRef, useState } from "react";

import type { Project as Projeto } from "@/types/project";

import CartaoProjeto from "./ProjectCard";

interface PropriedadesCarrosselProjetos {
  projetos: Projeto[];
}

export default function CarrosselProjetos({
  projetos,
}: PropriedadesCarrosselProjetos) {
  const trilhaRef = useRef<HTMLDivElement | null>(null);
  const reservaFinalRef = useRef<HTMLDivElement | null>(null);

  const [indiceAtivo, definirIndiceAtivo] = useState(0);

  const quantidadeProjetos = String(projetos.length).padStart(2, "0");

  /* =========================================
     RESERVA DE ESPAÇO PARA O HOVER FINAL
  ========================================= */


  /* =========================================
     NAVEGAÇÃO DO CARROSSEL
  ========================================= */

  function obterPassoRolagem() {
    const trilha = trilhaRef.current;

    if (!trilha) return 0;

    const primeiroCartao =
      trilha.querySelector<HTMLElement>(
        ".cartao-projeto--carrossel"
      );

    const espacamento =
      Number.parseFloat(
        window.getComputedStyle(trilha).columnGap
      ) || 0;

    return primeiroCartao
      ? primeiroCartao.getBoundingClientRect().width +
          espacamento
      : trilha.clientWidth * 0.8;
  }

  function atualizarIndiceAtivo() {
    const trilha = trilhaRef.current;

    if (!trilha || projetos.length <= 1) return;

    const passo = obterPassoRolagem();

    if (passo <= 0) return;

    const proximoIndice = Math.min(
      projetos.length - 1,
      Math.max(
        0,
        Math.round(trilha.scrollLeft / passo)
      )
    );

    definirIndiceAtivo(proximoIndice);
  }

  function rolarPorEtapa(direcao: -1 | 1) {
    const trilha = trilhaRef.current;

    if (!trilha) return;

    const passo = obterPassoRolagem();

    if (passo <= 0) return;

    trilha.scrollBy({
      left: direcao * passo,
      behavior: "smooth",
    });
  }

  /* =========================================
     RENDERIZAÇÃO
  ========================================= */

  return (
    <section
      className="
        relative w-full max-w-full min-w-0
        overflow-hidden
        border border-machine-grey/25
        bg-obsidian/45
      "
      aria-label="Featured projects"
    >
      {/* IDENTIFICAÇÃO DO CARROSSEL */}

      <div className="flex min-h-8 items-start justify-between gap-3">
        <span
          className="
            -ml-px -mt-px
            inline-flex w-fit shrink
            bg-industrial-amber
            px-6 py-3
            font-mono text-[9px] font-semibold
            leading-none tracking-widest
            text-obsidian
          "
        >
          PROJECT STREAM / 01
        </span>

        <span className="shrink-0 px-3 pt-2 terminal-meta">
          ENTRIES: {quantidadeProjetos}
        </span>
      </div>

      {/* TRILHA DE PROJETOS */}

      {projetos.length === 0 ? (
        <div
          className="
            border-t border-machine-grey/30
            px-4 py-10 md:px-6
            font-mono text-[10px]
            tracking-widest text-warm-ash/50
          "
        >
          NO ARCHIVE ENTRIES AVAILABLE.
        </div>
      ) : (
        <div
          ref={trilhaRef}
          onScroll={atualizarIndiceAtivo}
          className="
            flex min-w-0 items-start
            snap-x snap-mandatory
            gap-5 md:gap-7
            overflow-x-auto overflow-y-hidden
            overscroll-x-contain
            scroll-smooth
            border-t border-machine-grey/30
            px-4 py-5 md:px-6 md:py-7
          "
          role="region"
          aria-label="Project carousel"
          tabIndex={0}
        >
          {projetos.map((projeto, indice) => (
            <div
              key={projeto.id}
              className={`
                min-w-0 shrink-0 snap-start
                ${indice === projetos.length - 1 ? "mb-[400px]" : ""}
              `}
            >
              <CartaoProjeto
                projeto={projeto}
                variante="carrossel"
              />
            </div>
          ))}

          {/* RESERVA INVISÍVEL NO FINAL */}

          <div
            ref={reservaFinalRef}
            aria-hidden="true"
            className="
              pointer-events-none
              w-px shrink-0
              self-start
              opacity-0
            "
            style={{ height: 0 }}
          />
        </div>
      )}

      {/* INFORMAÇÕES E NAVEGAÇÃO */}

      <div
        className="
          flex items-center justify-between
          gap-4
          border-t border-machine-grey/30
          px-4 py-3 md:px-6
        "
      >
        <span className="terminal-meta text-warm-ash/60">
          ARCHIVE / SELECTED PROJECTS{" "}
          {projetos.length > 0 &&
            `· ${String(indiceAtivo + 1).padStart(2, "0")}/${quantidadeProjetos}`}
        </span>

        <div className="flex items-center gap-2 font-mono text-[9px] tracking-widest">
          <button
            type="button"
            onClick={() => rolarPorEtapa(-1)}
            disabled={indiceAtivo === 0}
            className="
              border border-machine-grey/35
              px-2.5 py-1
              text-warm-ash/70
              transition-colors
              hover:border-industrial-amber
              hover:text-industrial-amber
              disabled:opacity-35
              cursor-pointer
            "
          >
            ← PREV
          </button>

          <button
            type="button"
            onClick={() => rolarPorEtapa(1)}
            disabled={
              projetos.length <= 1 ||
              indiceAtivo >= projetos.length - 1
            }
            className="
              border border-industrial-amber/50
              px-2.5 py-1
              text-industrial-amber
              transition-colors
              hover:bg-industrial-amber
              hover:text-obsidian
              disabled:opacity-35
              cursor-pointer
            "
          >
            NEXT →
          </button>
        </div>
      </div>
    </section>
  );
}
