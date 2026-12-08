
import type { Metadata } from "next";
import SiteLayout from "@/components/interface/SiteLayout";

export const metadata: Metadata = {
  title: "About | Arthur D. Ramos",
  description:
    "Trajetória profissional, experiências e áreas de atuação de Arthur das Chagas Ramos.",
};

const experiences = [
  {
    id: "001",
    company: "Cedro Ramos",
    area: "Design · Gestão · Marcenaria",
    description:
      "Atuação em projetos de mobiliário, modelagem 3D, desenvolvimento de soluções, orçamentos e processos operacionais.",
    reference: "AR.001",
  },
  {
    id: "002",
    company: "Projetos e soluções digitais",
    area: "CRM · Autoatendimento · Sistemas",
    description:
      "Participação em projetos para organizações como Grupo Adamin, incluindo soluções de CRM e autoatendimento.",
    reference: "AR.002",
  },
];

const disciplines = [
  {
    id: "001",
    title: "Software Development",
    description: "Desenvolvimento de sistemas, aplicações e soluções digitais.",
    reference: "AR.001",
  },
  {
    id: "002",
    title: "Engineering",
    description: "Lógica, processos, modelagem e resolução de problemas.",
    reference: "AR.002",
  },
  {
    id: "003",
    title: "Graphic Design",
    description: "Identidade visual, comunicação e experiências visuais.",
    reference: "AR.003",
  },
];

export default function AboutPage() {
  return (
    <SiteLayout activePage="about">
      <main className="min-h-screen py-8 md:py-12 lg:py-16">
        <div
          className="
            portfolio-grid
            grid-cols-4
            md:grid-cols-8
            lg:grid-cols-12
            gap-y-8
          "
        >
          {/* PROFILE */}
          <section
            className="
              relative
              col-span-4
              md:col-span-8
              lg:col-span-12
              border border-industrial-amber/80
              bg-obsidian/55
            "
          >
            {/* PANEL HEADER */}
            <div className="flex min-h-8 items-start justify-between gap-3">
              <span
                className="
                  -ml-px -mt-px
                  inline-flex w-fit shrink
                  bg-industrial-amber
                  px-3 py-2
                  font-mono text-[9px]
                  leading-none tracking-widest
                  text-obsidian
                "
              >
                0001 / PERSONAL PROFILE INDEX
              </span>

              <span
                className="
                  shrink-0
                  px-3 pt-2
                  font-mono text-[9px]
                  tracking-wider
                  text-machine-grey
                "
              >
                AR.001
              </span>
            </div>

            {/* PROFILE CONTENT */}
            <div
              className="
                terminal-cell
                grid gap-8
                lg:grid-cols-12
                lg:gap-12
              "
            >
              <div className="lg:col-span-5">
                <span className="terminal-label text-industrial-amber">
                  IDENTIFICATION
                </span>

                <h1
                  className="
                    mt-4
                    font-display
                    text-4xl font-medium
                    leading-[1.08]
                    tracking-[-0.055em]
                    text-warm-ash
                    sm:text-5xl
                    lg:text-6xl
                  "
                >
                  Arthur das
                  <br />
                  Chagas Ramos.
                </h1>
              </div>

              <div className="flex flex-col justify-between gap-8 lg:col-span-7">
                <div>
                  <span className="terminal-label text-industrial-amber">
                    OVERVIEW
                  </span>

                  <p className="mt-4 max-w-2xl font-sans text-sm leading-7 text-warm-ash/60">
                    Conecto software, engenharia e design para desenvolver
                    soluções e experiências digitais.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="/cv.pdf"
                    download
                    className="
                      flex items-center justify-between gap-5
                      border border-industrial-amber
                      bg-industrial-amber
                      px-5 py-4
                      font-mono text-[10px]
                      tracking-wider
                      text-obsidian
                      transition-colors
                      hover:bg-amber-light
                    "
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

            {/* PROFILE FOOTER */}
            <div className="border-t border-industrial-amber/40 px-5 py-4 md:px-7">
              <span className="terminal-meta">
                PERSONAL RECORD / ACTIVE
              </span>
            </div>
          </section>

          {/* EXPERIENCE */}
          <section
            className="
              relative
              col-span-4
              md:col-span-8
              lg:col-span-12
              border border-industrial-amber/80
              bg-obsidian/55
            "
          >
            {/* PANEL HEADER */}
            <div className="flex min-h-8 items-start justify-between gap-3">
              <span
                className="
                  -ml-px -mt-px
                  inline-flex w-fit shrink
                  bg-industrial-amber
                  px-3 py-2
                  font-mono text-[9px]
                  leading-none tracking-widest
                  text-obsidian
                "
              >
                0002 / PROFESSIONAL EXPERIENCE
              </span>

              <span
                className="
                  shrink-0
                  px-3 pt-2
                  font-mono text-[9px]
                  tracking-wider
                  text-machine-grey
                "
              >
                AR.002
              </span>
            </div>

            {/* EXPERIENCE CONTENT */}
            <div className="terminal-cell !px-0 !py-0">
              {experiences.map((experience, index) => (
                <article
                  key={experience.id}
                  className="
                    grid gap-4
                    border-b border-industrial-amber/25
                    px-5 py-6
                    last:border-b-0
                    sm:px-7
                    lg:grid-cols-12 lg:gap-8
                  "
                >
                  <div className="lg:col-span-2">
                    <span className="terminal-meta text-industrial-amber">
                      {experience.reference}
                    </span>
                  </div>

                  <div className="lg:col-span-4">
                    <h2 className="font-display text-xl font-medium text-warm-ash">
                      {experience.company}
                    </h2>

                    <span className="mt-2 block font-mono text-[10px] tracking-wider text-machine-grey">
                      {experience.area}
                    </span>
                  </div>

                  <p className="font-sans text-sm leading-7 text-warm-ash/60 lg:col-span-6">
                    {experience.description}
                  </p>
                </article>
              ))}
            </div>

            {/* EXPERIENCE FOOTER */}
            <div className="border-t border-industrial-amber/40 px-5 py-4 md:px-7">
              <span className="terminal-meta">
                RECORDS / {String(experiences.length).padStart(2, "0")}
              </span>
            </div>
          </section>

          {/* DISCIPLINES */}
          <section
            className="
              relative
              col-span-4
              md:col-span-8
              lg:col-span-12
              border border-industrial-amber/80
              bg-obsidian/55
            "
          >
            {/* PANEL HEADER */}
            <div className="flex min-h-8 items-start justify-between gap-3">
              <span
                className="
                  -ml-px -mt-px
                  inline-flex w-fit shrink
                  bg-industrial-amber
                  px-3 py-2
                  font-mono text-[9px]
                  leading-none tracking-widest
                  text-obsidian
                "
              >
                0003 / AREAS OF EXPERTISE
              </span>

              <span
                className="
                  shrink-0
                  px-3 pt-2
                  font-mono text-[9px]
                  tracking-wider
                  text-machine-grey
                "
              >
                AR.003
              </span>
            </div>

            {/* DISCIPLINES CONTENT */}
            <div className="grid grid-cols-1 md:grid-cols-3">
              {disciplines.map((discipline, index) => (
                <article
                  key={discipline.id}
                  className={`
                    terminal-cell
                    flex flex-col gap-5
                    border-b border-industrial-amber/25
                    md:border-b-0
                    ${index !== 0 ? "md:border-l md:border-industrial-amber/25" : ""}
                  `}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9px] tracking-widest text-industrial-amber">
                      DISCIPLINE / {discipline.id}
                    </span>

                    <span className="terminal-meta">
                      {discipline.reference}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-medium text-warm-ash">
                      {discipline.title}
                    </h2>

                    <p className="mt-3 font-sans text-sm leading-7 text-warm-ash/60">
                      {discipline.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* DISCIPLINES FOOTER */}
            <div className="border-t border-industrial-amber/40 px-5 py-4 md:px-7">
              <span className="terminal-meta">
                DISCIPLINES / 03
              </span>
            </div>
          </section>
        </div>
      </main>
    </SiteLayout>
  );
}
