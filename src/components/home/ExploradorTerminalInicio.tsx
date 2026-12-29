"use client";

import Link from "next/link";
import { useState } from "react";

type DetailEntry = {
  id: string;
  label: string;
  meta?: string;
  title: string;
  description: string;
  bullets?: string[];
  tags?: string[];
  href?: string;
  hrefLabel?: string;
};

type SectionNode = {
  id: string;
  code: string;
  label: string;
  sublabel: string;
  summaryTitle: string;
  summaryText: string;
  entries?: DetailEntry[];
};

const TERMINAL_DATA: SectionNode[] = [
  {
    id: "about",
    code: "01",
    label: "SOBRE MIM",
    sublabel: "PROFILE // SUMMARY",
    summaryTitle: "Arthur DC Ramos",
    summaryText:
      "Desenvolvedor de software em formação (Ciência da Computação) com base em Design Gráfico e modelagem 3D. Foco em construir interfaces funcionais, sistemas back-end e experiências visuais com identidade técnica.",
    entries: [
      {
        id: "focus",
        label: "Foco Técnico",
        meta: "CORE",
        title: "Software, Design & Sistemas",
        description:
          "Combinação de engenharia de software com rigor visual: do banco de dados e APIs até interfaces web em React/Next.js e cenas 3D em Three.js.",
        tags: ["TypeScript", "Next.js", "C# / .NET", "Python", "Three.js"],
      },
      {
        id: "education",
        label: "Formação",
        meta: "ACAD",
        title: "Base Acadêmica",
        description: "Percurso multidisciplinar unindo computação, design e indústria.",
        bullets: [
          "Bacharelado em Ciência da Computação — UNINOVE (em andamento)",
          "Tecnólogo em Design Gráfico — concluído",
          "Ferramentaria de Moldes para Plástico — SENAI (concluído em 2016)",
        ],
      },
    ],
  },
  {
    id: "projects",
    code: "02",
    label: "PROJETOS",
    sublabel: "SELECTED WORK",
    summaryTitle: "Arquivo de Projetos",
    summaryText:
      "Selecione um registro no rodapé para inspecionar o escopo, a stack utilizada e o link direto.",
    entries: [
      {
        id: "portfolio",
        label: "Portfólio Pessoal",
        meta: "LIVE",
        title: "Interface Terminal HUD",
        description:
          "Aplicação web em Next.js, TypeScript, Tailwind CSS e Three.js/GLSL com estética de terminal industrial e deploy automatizado.",
        tags: ["Next.js", "TypeScript", "Three.js", "GLSL"],
        href: "/projects/",
        hrefLabel: "VER TODOS ↗",
      },
      {
        id: "lia",
        label: "L.I.A.",
        meta: "EXP",
        title: "Local AI Chat Interface",
        description:
          "Aplicação web auto-hospedada em Python Flask conectada a LLM local, com autenticação por tokens de sessão revogáveis e túnel Cloudflare.",
        tags: ["Python", "Flask", "LLM Local", "Cloudflare Tunnel"],
      },
    ],
  },
  {
    id: "experience",
    code: "03",
    label: "EMPRESAS",
    sublabel: "WORK HISTORY",
    summaryTitle: "Experiência Profissional",
    summaryText:
      "Trajetória prática passando por design, tecnologia, modelagem 3D e ambiente técnico.",
    entries: [
      {
        id: "cedro",
        label: "Cedro Ramos",
        meta: "DESIGN / TECH",
        title: "Desenvolvimento Visual & 3D",
        description:
          "Atuação com identidade visual, desenho técnico, modelagem 3D de móveis sob medida, orçamentos e atendimento direto ao cliente.",
        tags: ["3D", "Identidade Visual", "Desenho Técnico"],
      },
      {
        id: "oficina",
        label: "Ambiente Automotivo",
        meta: "TECH",
        title: "Sistemas & Suporte Técnico",
        description:
          "Experiência multidisciplinar com organização de sistemas internos, hospedagem local de site, medições 3D e elétrica.",
        tags: ["Infra Local", "Sistemas Internos", "Medição 3D"],
      },
    ],
  },
];

function ExplorerBackdrop({ stage }: { stage: 1 | 2 | 3 }) {
  const gridOpacity = stage === 1 ? 0.08 : stage === 2 ? 0.13 : 0.18;
  const ringRadius = stage === 1 ? 150 : stage === 2 ? 320 : 520;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Gradiente base obsidian + âmbar */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 22% 20%, rgba(217, 154, 66, 0.09), transparent 65%), radial-gradient(circle at 78% 72%, rgba(31, 31, 31, 0.38), rgba(10, 10, 10, 0.97) 78%)",
        }}
      />

      {/* Grade técnica SVG + contorno de varredura alinhado ao estágio */}
      <svg
        className="h-full w-full transition-opacity duration-500"
        style={{ opacity: gridOpacity }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="explorer-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="rgba(217, 154, 66, 0.35)"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#explorer-grid)" />

        {/* Arcos de referência ancorados à esquerda do terminal */}
        <circle
          cx="180"
          cy="50%"
          r={ringRadius}
          fill="none"
          stroke="rgba(217, 154, 66, 0.28)"
          strokeWidth="1"
          strokeDasharray="4 8"
          className="transition-all duration-700 ease-out"
        />
        <line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="rgba(217, 154, 66, 0.14)"
          strokeWidth="0.75"
        />
      </svg>

      {/* Vignette para manter o foco no HUD */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 48%, rgba(8, 8, 8, 0.72) 100%)",
        }}
      />
    </div>
  );
}

function ColumnBus({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex w-7 shrink-0 self-stretch flex-col items-center justify-between py-4 border-r border-industrial-amber/20 bg-obsidian/95 select-none"
    >
      <span className="h-1.5 w-1.5 rotate-45 border border-industrial-amber/70" />
      <div className="relative flex-1 w-px my-3 bg-industrial-amber/20 overflow-hidden">
        <span
          className={`
            absolute left-1/2 -translate-x-1/2 w-[3px] h-10 bg-industrial-amber
            transition-all duration-500 ease-out
            ${active ? "top-1/2 -translate-y-1/2 opacity-100" : "top-0 opacity-25"}
          `}
        />
      </div>
      <span className="font-mono text-[8px] text-industrial-amber/70 -rotate-90 tracking-widest">
        BUS
      </span>
    </div>
  );
}

export default function HomeTerminalExplorer() {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [activeDetailId, setActiveDetailId] = useState<string | null>(null);

  const activeSection = activeSectionId
    ? TERMINAL_DATA.find((item) => item.id === activeSectionId) ?? null
    : null;

  const activeDetail = activeSection?.entries?.find((entry) => entry.id === activeDetailId) ?? null;

  const stage: 1 | 2 | 3 = !activeSection ? 1 : !activeDetail ? 2 : 3;

  // Toggle booleano na Coluna 1: clicar na ativa volta ao estado inicial
  const handleToggleSection = (sectionId: string) => {
    if (activeSectionId === sectionId) {
      setActiveSectionId(null);
      setActiveDetailId(null);
      return;
    }
    setActiveSectionId(sectionId);
    setActiveDetailId(null);
  };

  // Toggle booleano na Coluna 2: clicar no ativo fecha a Coluna 3
  const handleToggleDetail = (entryId: string) => {
    setActiveDetailId((prev) => (prev === entryId ? null : entryId));
  };

  const frameMaxWidth =
    stage === 1 ? "lg:max-w-[340px]" : stage === 2 ? "lg:max-w-[820px]" : "lg:max-w-full";

  return (
    <section
      id="explorer"
      className="
        relative isolate w-full
        h-[100dvh] shrink-0 overflow-hidden
        border-t border-industrial-amber/20
        flex flex-col justify-center
        py-6 md:py-8
      "
    >
      <ExplorerBackdrop stage={stage} />

      <div className="portfolio-grid w-full h-full min-h-0 grid-cols-4 md:grid-cols-8 lg:grid-cols-12 grid-rows-[auto_minmax(0,1fr)] gap-y-5">
        {/* HEADER */}
        <div className="col-span-4 md:col-span-8 lg:col-span-12 flex flex-wrap items-end justify-between gap-4 shrink-0">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-industrial-amber">
              0002 / SYSTEM DIRECTORY
            </p>
            <h2 className="mt-1.5 font-display text-3xl md:text-4xl font-medium tracking-[-0.04em] text-warm-ash">
              Explorer
            </h2>
          </div>

          <span className="font-mono text-[10px] tracking-widest text-warm-ash/45">
            STAGE 0{stage}/03
          </span>
        </div>

        {/* TERMINAL DESDOBRÁVEL: altura travada ao grid para não empurrar o footer */}
        <div className="col-span-4 md:col-span-8 lg:col-span-12 h-full min-h-0 flex items-start justify-start">
          <div
            className={`
              w-full ${frameMaxWidth}
              h-full max-h-full min-h-0
              transition-[max-width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
              flex flex-col lg:flex-row lg:items-stretch
              border border-industrial-amber/65
              bg-obsidian/75
              overflow-hidden
            `}
          >
            {/* COLUNA 1: MENU (altura medida pelos itens + rodapé fixo) */}
            <div className="w-full lg:w-[320px] shrink-0 flex flex-col self-start max-h-full">
              <div className="flex items-center justify-between bg-industrial-amber px-4 py-2 font-mono text-[9px] font-semibold tracking-widest text-obsidian shrink-0">
                <span>01 // MENU</span>
                <span>{stage === 1 ? "IDLE" : "ACTIVE"}</span>
              </div>

              <nav className="flex flex-col divide-y divide-industrial-amber/20 overflow-y-auto min-h-0">
                {TERMINAL_DATA.map((section) => {
                  const isActive = activeSection?.id === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleToggleSection(section.id)}
                      className={`
                        w-full px-4 py-3.5 text-left transition-colors cursor-pointer
                        border-l-2 shrink-0
                        ${
                          isActive
                            ? "border-l-industrial-amber bg-industrial-amber/15 text-warm-ash"
                            : "border-l-transparent text-warm-ash/65 hover:bg-industrial-amber/[0.07] hover:text-warm-ash"
                        }
                      `}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium tracking-wider">
                          {section.code}{" // "}{section.label}
                        </span>
                        <span className="font-mono text-[10px] text-industrial-amber">
                          {isActive ? "■" : "→"}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[9px] tracking-widest text-warm-ash/40">
                        {section.sublabel}
                      </p>
                    </button>
                  );
                })}
              </nav>

              <div className="border-t border-industrial-amber/25 px-4 py-2.5 font-mono text-[9px] tracking-widest text-industrial-amber/80 shrink-0">
                &gt; TOGGLE PARA ABRIR / FECHAR
              </div>
            </div>

            {/* TRILHO GRÁFICO ENTRE COLUNA 1 E 2 */}
            <ColumnBus active={stage >= 2} />

            {/* COLUNA 2: CENTRAL (apenas o texto rola; botões ficam no rodapé fixo) */}
            <div
              className={`
                flex-1 min-w-0 min-h-0 flex flex-col
                transition-all duration-500 ease-out
                ${
                  activeSection
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-4 pointer-events-none hidden lg:flex lg:w-0 lg:flex-none lg:overflow-hidden"
                }
              `}
            >
              <div className="flex items-center justify-between border-b border-industrial-amber/25 px-4 py-2 font-mono text-[9px] tracking-widest text-machine-grey shrink-0">
                <span>02 // {activeSection?.label ?? "NODE"}</span>
                <span className="text-industrial-amber">ON</span>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-3">
                <h3 className="font-display text-2xl font-medium text-warm-ash">
                  {activeSection?.summaryTitle}
                </h3>
                <p className="font-sans text-xs md:text-sm leading-6 text-warm-ash/65">
                  {activeSection?.summaryText}
                </p>
              </div>

              {activeSection?.entries && activeSection.entries.length > 0 && (
                <div className="border-t border-industrial-amber/25 bg-obsidian/95 p-4 space-y-2 shrink-0">
                  <span className="block font-mono text-[9px] tracking-widest text-warm-ash/40">
                    &gt; TOGGLE NA 3ª COLUNA
                  </span>
                  <div className="flex flex-col gap-2">
                    {activeSection.entries.map((entry) => {
                      const isSelected = activeDetail?.id === entry.id;
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleToggleDetail(entry.id)}
                          className={`
                            flex items-center justify-between gap-3 px-3 py-2 text-left
                            border font-mono text-[10px] tracking-wider transition-colors cursor-pointer
                            ${
                              isSelected
                                ? "border-industrial-amber bg-industrial-amber text-obsidian font-semibold"
                                : "border-industrial-amber/35 bg-obsidian/80 text-warm-ash/75 hover:border-industrial-amber"
                            }
                          `}
                        >
                          <span>{entry.label}</span>
                          <span className="opacity-80">
                            {isSelected ? "ON" : entry.meta ?? "OFF"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* TRILHO GRÁFICO ENTRE COLUNA 2 E 3 */}
            <ColumnBus active={stage >= 3} />

            {/* COLUNA 3: INSPECTOR (corpo com scroll + rodapé fixo) */}
            <div
              className={`
                flex-1 min-w-0 min-h-0 flex flex-col bg-obsidian/90
                transition-all duration-500 ease-out
                ${
                  activeDetail
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-4 pointer-events-none hidden lg:flex lg:w-0 lg:flex-none lg:overflow-hidden"
                }
              `}
            >
              <div className="flex items-center justify-between border-b border-industrial-amber/25 px-4 py-2 font-mono text-[9px] tracking-widest text-machine-grey shrink-0">
                <span>03 // INSPECT</span>
                <span className="text-industrial-amber">
                  {activeDetail?.meta ?? "OFF"}
                </span>
              </div>

              {activeDetail && (
                <>
                  <div className="flex-1 min-h-0 overflow-y-auto p-5 md:p-6 space-y-4">
                    <h4 className="font-display text-xl md:text-2xl font-medium text-industrial-amber">
                      {activeDetail.title}
                    </h4>

                    <p className="font-sans text-xs md:text-sm leading-6 text-warm-ash/70">
                      {activeDetail.description}
                    </p>

                    {activeDetail.bullets && activeDetail.bullets.length > 0 && (
                      <ul className="space-y-2 border-l border-industrial-amber/40 pl-4 font-sans text-xs text-warm-ash/65">
                        {activeDetail.bullets.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    )}

                    {activeDetail.tags && activeDetail.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {activeDetail.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-machine-grey/35 px-2 py-0.5 font-mono text-[9px] tracking-wider text-warm-ash/65"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border-t border-industrial-amber/25 bg-obsidian/95 px-5 py-3 flex items-center justify-between gap-3 shrink-0">
                    <span className="font-mono text-[9px] tracking-widest text-warm-ash/45">
                      RECORD // {activeDetail.id.toUpperCase()}
                    </span>

                    {activeDetail.href && (
                      <Link
                        href={activeDetail.href}
                        className="inline-flex items-center border border-industrial-amber bg-industrial-amber/10 px-3.5 py-1.5 font-mono text-[10px] tracking-widest text-industrial-amber transition-colors hover:bg-industrial-amber hover:text-obsidian"
                      >
                        {activeDetail.hrefLabel ?? "ABRIR ↗"}
                      </Link>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}