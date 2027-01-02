
"use client";

import Link from "next/link";
import { useState } from "react";

import { disciplines } from "@/data/about/disciplines";
import { experiences } from "@/data/about/experiences";
import {
  competencies,
  competencyAxes,
} from "@/data/about/competencies";

import type {
  DisciplineItem,
  ExperienceItem,
  CompetencyProfile as CompetencyProfileData,
} from "@/data/about/types";

import CompetencyProfile from "./competencies/CompetencyProfile";

/* =========================================================
   EXPLORER TYPES
========================================================= */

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
  competency?: CompetencyProfileData;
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

/* =========================================================
   ABOUT / DISCIPLINES
========================================================= */

const disciplineEntries: DetailEntry[] = disciplines.map(
  (discipline: DisciplineItem) => ({
    id: `discipline-${discipline.id}`,
    label: discipline.title,
    meta: discipline.reference,
    title: discipline.title,
    description: discipline.description,
    tags: discipline.tools,
  }),
);

const educationEntry: DetailEntry = {
  id: "education",
  label: "Formação",
  meta: "ACADEMIC",
  title: "Formação Acadêmica",
  description:
    "Formação multidisciplinar envolvendo computação, design e conhecimentos técnicos industriais.",
  bullets: [
    "Ciência da Computação — UNINOVE | 6º semestre, em andamento.",
    "Design Gráfico — Tecnólogo, UNINOVE | Concluído.",
    "Ferramentaria de Moldes para Plástico — SENAI | Concluído em 2016.",
  ],
};

const aboutEntries: DetailEntry[] = [
  ...disciplineEntries,
  educationEntry,
];

/* =========================================================
   COMPETENCIES
========================================================= */

const competencyEntries: DetailEntry[] = competencies.map(
  (profile: CompetencyProfileData) => ({
    id: `competency-${profile.id}`,
    label: profile.name,
    meta: profile.reference,
    title: profile.name,
    description: profile.summary,
    tags: profile.tools,
    competency: profile,
  }),
);

/* =========================================================
   EXPERIENCES
========================================================= */

const experienceEntries: DetailEntry[] = experiences.map(
  (experience: ExperienceItem) => ({
    id: `experience-${experience.id}`,
    label: experience.company,
    meta: experience.status ?? "HISTORY",
    title: experience.area,
    description: experience.description,
    bullets: [
      ...(experience.period
        ? [`PERÍODO / ${experience.period}`]
        : []),
      ...(experience.status
        ? [
            `SITUAÇÃO / ${
              experience.status === "ACTIVE"
                ? "EM ANDAMENTO"
                : "CONCLUÍDA"
            }`,
          ]
        : []),
    ],
    tags: experience.highlights,
  }),
);

/* =========================================================
   TERMINAL DIRECTORY
========================================================= */

const TERMINAL_DATA: SectionNode[] = [
  {
    id: "about",
    code: "01",
    label: "SOBRE MIM",
    sublabel: "PROFILE // SUMMARY",
    summaryTitle: "Arthur DC Ramos",
    summaryText:
      "Perfil multidisciplinar entre desenvolvimento de software, design gráfico, modelagem 3D e processos técnicos industriais. Graduação em Ciência da Computação em andamento e Tecnólogo em Design Gráfico concluído.",
    entries: aboutEntries,
  },
  {
    id: "competencies",
    code: "02",
    label: "COMPETÊNCIAS",
    sublabel: "TECHNICAL SKILLS",
    summaryTitle: "Technical Competencies",
    summaryText:
      "Linguagens e ecossistemas de desenvolvimento utilizados em projetos acadêmicos, pessoais e experimentais. Selecione uma tecnologia para visualizar seu perfil técnico e suas áreas de aplicação.",
    entries: competencyEntries,
  },
  {
    id: "experience",
    code: "03",
    label: "EXPERIÊNCIA",
    sublabel: "PROFESSIONAL HISTORY",
    summaryTitle: "Experiência Profissional",
    summaryText:
      "Experiência em empresa familiar e ambientes técnicos e industriais, com atividades ligadas a design, projetos sob medida, orçamentos, metrologia e operações.",
    entries: experienceEntries,
  },
];

/* =========================================================
   EXPLORER BACKDROP
========================================================= */

function ExplorerBackdrop({
  stage,
}: {
  stage: 1 | 2 | 3;
}) {
  const gridOpacity =
    stage === 1 ? 0.08 : stage === 2 ? 0.13 : 0.18;

  const ringRadius =
    stage === 1 ? 150 : stage === 2 ? 320 : 520;

  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute inset-0
        -z-10 overflow-hidden
      "
    >
      {/* GRADIENT BASE */}

      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse 70% 45% at 22% 20%,
              color-mix(
                in srgb,
                var(--color-industrial-amber) 9%,
                transparent
              ),
              transparent 65%
            ),
            radial-gradient(
              circle at 78% 72%,
              color-mix(
                in srgb,
                var(--color-machine-grey) 38%,
                transparent
              ),
              color-mix(
                in srgb,
                var(--color-obsidian) 97%,
                transparent
              ) 78%
            )
          `,
        }}
      />

      {/* TECHNICAL GRID */}

      <svg
        className="
          h-full w-full
          transition-opacity duration-500
        "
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
              stroke="var(--color-industrial-amber)"
              strokeOpacity="0.35"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>

        <rect
          width="100%"
          height="100%"
          fill="url(#explorer-grid)"
        />

        {/* REFERENCE RING */}

        <circle
          cx="180"
          cy="50%"
          r={ringRadius}
          fill="none"
          stroke="var(--color-industrial-amber)"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="4 8"
          className="transition-all duration-700 ease-out"
        />

        <line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="var(--color-industrial-amber)"
          strokeOpacity="0.14"
          strokeWidth="0.75"
        />
      </svg>

      {/* VIGNETTE */}

      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              circle at 50% 50%,
              transparent 48%,
              color-mix(
                in srgb,
                var(--color-obsidian) 72%,
                transparent
              ) 100%
            )
          `,
        }}
      />
    </div>
  );
}

/* =========================================================
   COLUMN BUS
========================================================= */

function ColumnBus({
  active,
}: {
  active: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="
        hidden lg:flex
        w-7 shrink-0 self-stretch
        flex-col items-center justify-between
        border-r border-machine-grey/25
        bg-obsidian/95 py-4
        select-none
      "
    >
      <span className="
        h-1.5 w-1.5 rotate-45
        border border-machine-grey/65
      " />

      <div className="
        relative my-3 flex w-px flex-1
        overflow-hidden bg-machine-grey/20
      ">
        <span
          className={`
            absolute left-1/2
            h-10 w-[3px]
            -translate-x-1/2
            bg-industrial-amber
            transition-all duration-500 ease-out
            ${
              active
                ? "top-1/2 -translate-y-1/2 opacity-100"
                : "top-0 opacity-25"
            }
          `}
        />
      </div>

      <span className="
        -rotate-90
        font-mono text-[8px]
        tracking-widest text-industrial-amber/70
      ">
        BUS
      </span>
    </div>
  );
}

/* =========================================================
   HOME TERMINAL EXPLORER
========================================================= */

export default function HomeTerminalExplorer() {
  const [activeSectionId, setActiveSectionId] =
    useState<string | null>(null);

  const [activeDetailId, setActiveDetailId] =
    useState<string | null>(null);

  const activeSection = activeSectionId
    ? TERMINAL_DATA.find(
        (item) => item.id === activeSectionId,
      ) ?? null
    : null;

  const activeDetail =
    activeSection?.entries?.find(
      (entry) => entry.id === activeDetailId,
    ) ?? null;

  const stage: 1 | 2 | 3 = !activeSection
    ? 1
    : !activeDetail
      ? 2
      : 3;

  const handleToggleSection = (sectionId: string) => {
    if (activeSectionId === sectionId) {
      setActiveSectionId(null);
      setActiveDetailId(null);
      return;
    }

    setActiveSectionId(sectionId);
    setActiveDetailId(null);
  };

  const handleToggleDetail = (entryId: string) => {
    setActiveDetailId((previous) =>
      previous === entryId ? null : entryId,
    );
  };

  const frameMaxWidth =
    stage === 1
      ? "lg:max-w-[340px]"
      : stage === 2
        ? "lg:max-w-[820px]"
        : "lg:max-w-full";

  return (
    <section
      id="explorer"
      className="
        secao-encaixe-site
        relative isolate flex
        h-[100dvh] w-full shrink-0
        flex-col justify-center
        overflow-hidden
        border-t border-machine-grey/25
        py-6 md:py-8
      "
    >
      <ExplorerBackdrop stage={stage} />

      <div
        className="
          portfolio-grid
          grid-cols-4 md:grid-cols-8 lg:grid-cols-12
          grid-rows-[auto_minmax(0,1fr)]
          h-full w-full min-h-0
          gap-y-5
        "
      >
        {/* =================================================
            HEADER
        ================================================= */}

        <div
          className="
            col-span-4 md:col-span-8 lg:col-span-12
            flex shrink-0 flex-wrap
            items-end justify-between gap-4
          "
        >
          <div>
            <p className="
              font-mono text-[10px]
              tracking-[0.2em] text-industrial-amber
            ">
              0002 / SYSTEM DIRECTORY
            </p>

            <h2 className="
              mt-1.5 font-display
              text-3xl font-medium
              tracking-[-0.04em] text-warm-ash
              md:text-4xl
            ">
              Explorer
            </h2>
          </div>

          <span className="
            font-mono text-[10px]
            tracking-widest text-warm-ash/45
          ">
            STAGE 0{stage}/03
          </span>
        </div>

        {/* =================================================
            TERMINAL FRAME
        ================================================= */}

        <div
          className="
            col-span-4 md:col-span-8 lg:col-span-12
            flex h-full min-h-0
            items-start justify-start
          "
        >
          <div
            className={`
              neutral-frame
              relative isolate
              flex h-full max-h-full
              w-full min-h-0
              flex-col overflow-hidden
              bg-obsidian/50
              backdrop-blur-xs
              transition-[max-width]
              duration-500
              ease-[cubic-bezier(0.22,1,0.36,1)]
              lg:flex-row lg:items-stretch
              ${frameMaxWidth}
            `}
          >
            {/* CANTONEIRAS DA MOLDURA */}

            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute -top-px -left-px z-30
                h-2 w-2
                border-l-2 border-t-2
                border-machine-grey/80
              "
            />

            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute -top-px -right-px z-30
                h-2 w-2
                border-r-2 border-t-2
                border-machine-grey/80
              "
            />

            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute -bottom-px -left-px z-30
                h-2 w-2
                border-b-2 border-l-2
                border-machine-grey/80
              "
            />

            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute -bottom-px -right-px z-30
                h-2 w-2
                border-b-2 border-r-2
                border-machine-grey/80
              "
            />

            {/* =================================================
                COLUMN 1 / MENU
            ================================================= */}

            <div
              className="
                relative z-[1]
                flex max-h-full w-full shrink-0
                flex-col self-start
                lg:w-[320px]
              "
            >
              {/* MENU HEADER */}

              <div className="
                flex shrink-0 items-center justify-between
                bg-industrial-amber
                px-4 py-2
                font-mono text-[9px]
                font-semibold tracking-widest
                text-obsidian
              ">
                <span>01 // MENU</span>
                <span>{stage === 1 ? "IDLE" : "ACTIVE"}</span>
              </div>

              {/* SECTION NAVIGATION */}

              <nav
                aria-label="Explorer sections"
                className="
                  flex min-h-0
                  flex-col overflow-y-auto
                  divide-y divide-machine-grey/25
                "
              >
                {TERMINAL_DATA.map((section) => {
                  const isActive =
                    activeSection?.id === section.id;

                  return (
                    <button
                      key={section.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        handleToggleSection(section.id)
                      }
                      className={`
                        flex w-full shrink-0
                        cursor-pointer
                        items-center justify-between
                        border-l-2
                        px-4 py-3.5
                        text-left
                        transition-colors
                        ${
                          isActive
                            ? "border-l-industrial-amber bg-industrial-amber/15 text-warm-ash"
                            : "border-l-transparent text-warm-ash/65 hover:bg-industrial-amber/[0.07] hover:text-warm-ash"
                        }
                      `}
                    >
                      <div>
                        <span className="
                          font-mono text-[11px]
                          font-medium tracking-wider
                        ">
                          {section.code}{" // "}{section.label}
                        </span>

                        <p className="
                          mt-1 font-mono text-[9px]
                          tracking-widest text-warm-ash/40
                        ">
                          {section.sublabel}
                        </p>
                      </div>

                      <span className="
                        font-mono text-[10px]
                        text-industrial-amber
                      ">
                        {isActive ? "■" : "→"}
                      </span>
                    </button>
                  );
                })}
              </nav>

              {/* PROJECT ARCHIVE */}

              <div className="
                shrink-0
                border-t border-machine-grey/25
                bg-obsidian/95
                p-3
              ">
                <Link
                  href="/projects/"
                  className="
                    flex items-center justify-between
                    border border-industrial-amber/40
                    bg-industrial-amber/[0.04]
                    px-3 py-2.5
                    font-mono text-[9px]
                    tracking-widest
                    text-industrial-amber
                    transition-colors
                    hover:border-industrial-amber
                    hover:bg-industrial-amber/10
                  "
                >
                  <span>PROJECT ARCHIVE</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>

              {/* MENU FOOTER */}

              <div className="
                shrink-0
                border-t border-machine-grey/25
                px-4 py-2.5
                font-mono text-[9px]
                tracking-widest
                text-industrial-amber/80
              ">
                DIRECTORY / 03 SECTIONS
              </div>
            </div>

            {/* BUS 01 */}

            <ColumnBus active={stage >= 2} />

            {/* =================================================
                COLUMN 2 / SECTION INDEX
            ================================================= */}

            <div
              className={`
                relative z-[1]
                flex min-h-0 min-w-0
                flex-1 flex-col
                transition-all duration-500 ease-out
                ${
                  activeSection
                    ? "translate-x-0 opacity-100"
                    : "hidden -translate-x-4 opacity-0 pointer-events-none lg:flex lg:w-0 lg:flex-none lg:overflow-hidden"
                }
              `}
            >
              {/* SECTION HEADER */}

              <div className="
                flex shrink-0
                items-center justify-between
                border-b border-machine-grey/25
                px-4 py-2
                font-mono text-[9px]
                tracking-widest text-machine-grey
              ">
                <span>
                  02 // {activeSection?.label ?? "NODE"}
                </span>

                <span className="text-industrial-amber">
                  ON
                </span>
              </div>

              {/* SECTION SUMMARY */}

              <div className="
                min-h-0 flex-1
                space-y-3 overflow-y-auto
                p-5
              ">
                <h3 className="
                  font-display text-2xl
                  font-medium text-warm-ash
                ">
                  {activeSection?.summaryTitle}
                </h3>

                <p className="
                  font-sans text-xs
                  leading-6 text-warm-ash/65
                  md:text-sm
                ">
                  {activeSection?.summaryText}
                </p>
              </div>

              {/* RECORD INDEX */}

              {activeSection?.entries &&
                activeSection.entries.length > 0 && (
                  <div className="
                    shrink-0 space-y-2
                    border-t border-machine-grey/25
                    bg-obsidian/95 p-4
                  ">
                    <span className="
                      block font-mono
                      text-[9px] tracking-widest
                      text-warm-ash/40
                    ">
                      {activeSection.id === "competencies"
                        ? "TECHNOLOGY REGISTRY"
                        : activeSection.id === "about"
                          ? "PROFILE INDEX"
                          : "EXPERIENCE INDEX"}
                    </span>

                    <div className="
                      flex max-h-[36vh]
                      flex-col gap-2 overflow-y-auto
                      pr-1
                    ">
                      {activeSection.entries.map((entry) => {
                        const isSelected =
                          activeDetail?.id === entry.id;

                        return (
                          <button
                            key={entry.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() =>
                              handleToggleDetail(entry.id)
                            }
                            className={`
                              flex items-center justify-between
                              gap-3 border px-3 py-2
                              text-left font-mono
                              text-[10px] tracking-wider
                              cursor-pointer transition-colors
                              ${
                                isSelected
                                  ? "border-industrial-amber bg-industrial-amber text-obsidian font-semibold"
                                  : "border-industrial-amber/35 bg-obsidian/80 text-warm-ash/75 hover:border-industrial-amber"
                              }
                            `}
                          >
                            <span className="truncate">
                              {entry.label}
                            </span>

                            <span className="shrink-0 opacity-80">
                              {isSelected
                                ? "ON"
                                : entry.meta ?? "OFF"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
            </div>

            {/* BUS 02 */}

            <ColumnBus active={stage >= 3} />

            {/* =================================================
                COLUMN 3 / INSPECTOR
            ================================================= */}

            <div
              className={`
                relative z-[1]
                flex min-h-0 min-w-0
                flex-1 flex-col
                bg-obsidian/90
                transition-all duration-500 ease-out
                ${
                  activeDetail
                    ? "translate-x-0 opacity-100"
                    : "hidden -translate-x-4 opacity-0 pointer-events-none lg:flex lg:w-0 lg:flex-none lg:overflow-hidden"
                }
              `}
            >
              {/* INSPECTOR HEADER */}

              <div className="
                flex shrink-0
                items-center justify-between
                border-b border-machine-grey/25
                px-4 py-2
                font-mono text-[9px]
                tracking-widest text-machine-grey
              ">
                <span>03 // INSPECT</span>

                <span className="text-industrial-amber">
                  {activeDetail?.meta ?? "OFF"}
                </span>
              </div>

              {activeDetail && (
                <>
                  {/* CONTENT AREA */}

                  <div className="
                    min-h-0 flex-1
                    overflow-y-auto
                    p-5 md:p-6
                  ">
                    {/* COMPETENCY PROFILE */}

                    {activeDetail.competency ? (
                      <CompetencyProfile
                        profile={activeDetail.competency}
                        axes={competencyAxes}
                      />
                    ) : (
                      /* GENERAL RECORD */

                      <div className="space-y-4">
                        <h4 className="
                          font-display
                          text-xl font-medium
                          text-industrial-amber
                          md:text-2xl
                        ">
                          {activeDetail.title}
                        </h4>

                        <p className="
                          font-sans text-xs
                          leading-6 text-warm-ash/70
                          md:text-sm
                        ">
                          {activeDetail.description}
                        </p>

                        {activeDetail.bullets &&
                          activeDetail.bullets.length > 0 && (
                            <ul className="
                              space-y-2
                              border-l border-industrial-amber/40
                              pl-4 font-sans
                              text-xs text-warm-ash/65
                            ">
                              {activeDetail.bullets.map((line) => (
                                <li key={line}>{line}</li>
                              ))}
                            </ul>
                          )}

                        {activeDetail.tags &&
                          activeDetail.tags.length > 0 && (
                            <div className="
                              flex flex-wrap gap-1.5 pt-2
                            ">
                              {activeDetail.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="
                                    border border-machine-grey/35
                                    px-2 py-0.5
                                    font-mono text-[9px]
                                    tracking-wider
                                    text-warm-ash/65
                                  "
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                      </div>
                    )}
                  </div>

                  {/* INSPECTOR FOOTER */}

                  <div className="
                    flex shrink-0
                    items-center justify-between gap-3
                    border-t border-machine-grey/25
                    bg-obsidian/95
                    px-5 py-3
                  ">
                    <span className="
                      font-mono text-[9px]
                      tracking-widest
                      text-warm-ash/45
                    ">
                      RECORD // {activeDetail.id.toUpperCase()}
                    </span>

                    {activeDetail.href && (
                      <Link
                        href={activeDetail.href}
                        className="
                          inline-flex items-center
                          border border-industrial-amber
                          bg-industrial-amber/10
                          px-3.5 py-1.5
                          font-mono text-[10px]
                          tracking-widest
                          text-industrial-amber
                          transition-colors
                          hover:bg-industrial-amber
                          hover:text-obsidian
                        "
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
