
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import SiteLayout from "@/components/interface/SiteLayout";
import TerminalWindow from "@/components/about/TerminalWindow";
import StickyLayerStack, { type NodeItem } from "@/components/about/StickyLayerStack";
import { experiences } from "@/data/about/experiences";
import { disciplines } from "@/data/about/disciplines";

export const metadata: Metadata = {
  title: "About | Arthur DC Ramos",
  description:
    "Trajetória profissional, experiências e áreas de atuação de Arthur das Chagas Ramos.",
};

const GAP_BELOW_NAV = 16;
const DEBUG_COLORS = false;

export default function AboutPage() {
  const experienceNodes: NodeItem[] = experiences.map((exp, idx) => ({
    id: exp.id,
    indexLabel: `0${idx + 2}A / ${exp.company.toUpperCase()}`,
    reference: exp.reference,
    status: exp.status ?? "RECORD",
    title: exp.company,
    subtitle: exp.area,
    description: exp.description,
    tags: exp.highlights,
    footerLeft: exp.period ?? "EXPERIENCE RECORD",
    footerRight: `NODE / ${exp.id}`,
  }));

  const disciplineNodes: NodeItem[] = disciplines.map((disc, idx) => ({
    id: disc.id,
    indexLabel: `0${idx + 1}B / DISCIPLINE`,
    reference: disc.reference,
    status: "SKILL",
    title: disc.title,
    description: disc.description,
    tags: disc.tools,
    footerLeft: "EXPERTISE MODULE",
    footerRight: disc.reference,
  }));

  const typeNodes: NodeItem[] = [
    {
      id: "type-exp",
      indexLabel: "SCHEMA / EXPERIENCE_ITEM",
      reference: "AR.TYPE.01",
      status: "MODEL",
      title: "ExperienceItem",
      subtitle: "src/data/about/types.ts",
      description:
        "Contrato de dados para empresas, períodos, destaques e status de atuação.",
      tags: ["id", "reference", "company", "area", "highlights"],
      footerLeft: "DATA CONTRACT",
      footerRight: "TYPE / 01",
    },
    {
      id: "type-disc",
      indexLabel: "SCHEMA / DISCIPLINE_ITEM",
      reference: "AR.TYPE.02",
      status: "MODEL",
      title: "DisciplineItem",
      subtitle: "src/data/about/types.ts",
      description:
        "Estrutura usada para registrar áreas de expertise e ferramentas associadas.",
      tags: ["id", "reference", "title", "description", "tools"],
      footerLeft: "DATA CONTRACT",
      footerRight: "TYPE / 02",
    },
  ];

  return (
    <SiteLayout activePage="about">
      <div
        className={`about-bg-layer relative -mb-[100svh] min-h-dvh w-full overflow-x-clip bg-obsidian ${
          DEBUG_COLORS ? "ring-4 ring-inset ring-[#ff1e38]" : ""
        }`}
        style={{ "--nav-height": "70px" } as CSSProperties}
      >
        <div className="relative z-10 w-full px-4 pt-4 pb-24 md:px-6">
          {/* PERSONAL PROFILE -> VERMELHO */}
          <div
            className={`sticky z-[1] ${
              DEBUG_COLORS
                ? "border-4 border-dashed border-[#ff1e38] bg-[#2a070c]"
                : ""
            }`}
            style={{
              top: `calc(var(--nav-height, 70px) + ${GAP_BELOW_NAV}px)`,
            }}
          >
            <TerminalWindow
              indexLabel="0001 / PERSONAL PROFILE INDEX"
              reference="AR.001"
              status="ONLINE"
              fullViewport
              footerLeft="PERSONAL RECORD / ACTIVE"
              footerRight="NODE / OVERVIEW"
              className={
                DEBUG_COLORS
                  ? "w-full bg-transparent border-transparent"
                  : "w-full"
              }
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                <div className="lg:col-span-6">
                  <span className="terminal-label text-industrial-amber">
                    IDENTIFICATION
                  </span>

                  <h1 className="mt-4 font-display text-5xl font-medium leading-[1.04] tracking-[-0.055em] text-warm-ash sm:text-6xl lg:text-7xl">
                    Arthur das
                    <br />
                    Chagas Ramos.
                  </h1>
                </div>

                <div className="flex flex-col justify-between gap-8 lg:col-span-6">
                  <div>
                    <span className="terminal-label text-industrial-amber">
                      OVERVIEW
                    </span>

                    <p className="mt-4 max-w-2xl font-sans text-base leading-8 text-warm-ash/70">
                      Conecto software, engenharia e design para desenvolver
                      soluções e experiências digitais.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="/cv.pdf"
                      download
                      className="flex items-center justify-between gap-5 border border-industrial-amber bg-industrial-amber px-6 py-4 font-mono text-[10px] tracking-wider text-obsidian transition-colors hover:bg-amber-light"
                    >
                      DOWNLOAD CV
                      <span aria-hidden="true">↗</span>
                    </a>

                    <span className="terminal-meta">
                      PDF / ATS COMPATIBLE
                    </span>
                  </div>
                </div>
              </div>
            </TerminalWindow>
          </div>

          <StickyLayerStack
            sectionLabel="NODE VIEW // PROFESSIONAL EXPERIENCE"
            items={experienceNodes}
            baseZIndex={20}
            debugColors={DEBUG_COLORS}
          />

          <StickyLayerStack
            sectionLabel="NODE VIEW // AREAS OF EXPERTISE"
            items={disciplineNodes}
            baseZIndex={120}
            debugColors={DEBUG_COLORS}
          />

          <StickyLayerStack
            sectionLabel="NODE VIEW // SCHEMA & TYPES"
            items={typeNodes}
            baseZIndex={220}
            debugColors={DEBUG_COLORS}
          />

          {/* STICKY RUNWAY -> SUSTENTAÇÃO FINAL */}
          <div
            aria-hidden="true"
            className="pointer-events-none h-[100svh] w-full"
          />
        </div>
      </div>
    </SiteLayout>
  );
}
