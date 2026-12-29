
import type { CSSProperties } from "react";
import type { Metadata } from "next";

import LayoutDoSite from "@/components/interface/LayoutDoSite";
import TerminalWindow from "@/components/about/TerminalWindow";
import StickyLayerStack, {
  type NodeItem,
} from "@/components/about/StickyLayerStack";

import { experiences } from "@/data/about/experiences";
import { disciplines } from "@/data/about/disciplines";

export const metadata: Metadata = {
  title: "About | Arthur DC Ramos",
  description:
    "Trajetória profissional, experiências e áreas de atuação de Arthur das Chagas Ramos.",
};

const GAP_BELOW_NAV = 16;
const DEBUG_COLORS = false;

const ASCII_LOGO = String.raw`
                     <span style="color:#ffffff">//--------//////B@$@@\\\\\\--------\\</span>                     
                  <span style="color:#ffffff">/------------------$$$$$$-----------------\\</span>                 
               <span style="color:#ffffff">//---------//$$$$$$$$$$$$$$$$$$$$$$$\\----------\\</span>              
            <span style="color:#ffffff">//-------//$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$\-------\\</span>            
          <span style="color:#ffffff">//-----//$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$\\---\-\\</span>          
        <span style="color:#ffffff">/////-//$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$\\--\\\\</span>        
       <span style="color:#ffffff">///////$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$\\\\\\\\</span>      
     <span style="color:#ffffff">///////$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$\\\\\\</span>     
    <span style="color:#ffffff">//////$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$\\\\\\</span>    
   <span style="color:#ffffff">/////$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$\\\\\</span>   
  <span style="color:#ffffff">/////$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$\\\\\</span>  
 <span style="color:#ffffff">/////$$$$$$$$$$$$$$$$$$$$$$$$$$$$$/-------\$$$$$$$$$$$$$$$$$$$$$$$$$$$$$\\\\\</span> 
<span style="color:#ffffff">/////$$$$$$$$$$$$$$$$$$$$$$$$$$//-------------\\$$$$$$$$$$$$$$$$$$$$$$$$$$\\\\\</span>
<span style="color:#ffffff">////$$$$$$$$$$$$$$$$$$$$$$$$$//-----------------\\$$$$$$$$$$$$$$$$$$$$$$$$$\\\\</span>
<span style="color:#ffffff">///$$$$$$$$$$$$$$$$$$$$$$$$////---//       \----\\\\$$$$$$$$$$$$$$$$$$$$$$$$\\\</span>
<span style="color:#ffffff">/|/$$$$$$$$$$$$$$$$$$$$$$$//////               \\\\\\$$$$$$$$$$$$$$$$$$$$$$$\|\</span>
<span style="color:#ffffff">/|$$$$$$$$$$$$$$$$$$$$$$$/////                   \\\\\$$$$$$$$$$$$$$$$$$$$$$$|\</span>
<span style="color:#ffffff">//$$$$$$$$$$$$$$$$$$$$$$$////                     \\\\$$$$$$$$$$$$$$$$$$$$$$$\\</span>
<span style="color:#ffffff">-/$$$$$$$$$$$$$$$$$$$$$$$|||                       |||$$$$$$$$$$$$$$$$$$$$$$$\\</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$|||                       |||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$|||                       |||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$|||                       |||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$|||                       |||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$|||                       |||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$|||      //-------\\      |||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$|||   //-------------\\   |||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||| ///---------------\\\ |||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$|||////-//$$$$$$$$$\\-\\\\|||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||\/////$$$$$$$$$$$$$\\\\\/||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||////$$$$$$$$$$$$$$$$$\\\\||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||/$$$$$$$$$$$$$$$$$$$\||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$|</span><span style="color:#f5f5f5">|</span><span style="color:#ffffff">||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||</span><span style="color:#f7f7f7">|</span><span style="color:#ffffff">|$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$||||$$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$$/||||\$$$$$$$$$$$$$$$$$$$/||||\$$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$$////\\\\$$$$$$$$$$$$$$$$$////\\\\$$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$$$$/////\\\\\$$$$$$$$$$$$$$$/////\\\\\$$$$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$$$$$$//-////  \\\\-\\$$$$$$$$$//-////  \\\\-\\$$$$$$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">$$$$$$$$$$$$$$/-------///    \\\\--------------///    \\\-------\$$$$$$$$$$$$$@</span>
<span style="color:#ffffff">@@@@@@@@@@@@@@//////--/        \\-\\</span><span style="color:#fdfdfd">\</span><span style="color:#ffffff">\---/</span><span style="color:#fdfdfd">/</span><span style="color:#ffffff">//-//        \\-\\\\\\@@@@@@@@@@@@$B</span>
`.replace(/^\n|\n$/g, "");

export default function AboutPage() {
  const experienceNodes: NodeItem[] = experiences.map(
    (exp, idx) => ({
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
    }),
  );

  const disciplineNodes: NodeItem[] = disciplines.map(
    (disc, idx) => ({
      id: disc.id,
      indexLabel: `0${idx + 1}B / DISCIPLINE`,
      reference: disc.reference,
      status: "SKILL",
      title: disc.title,
      description: disc.description,
      tags: disc.tools,
      footerLeft: "EXPERTISE MODULE",
      footerRight: disc.reference,
    }),
  );

  const academicNodes: NodeItem[] = [
    {
      id: "edu-001",
      indexLabel: "EDUCATION / 01",
      reference: "AR.EDU.01",
      status: "IN PROGRESS",
      title: "Computer Science",
      subtitle: "UNINOVE / SANTO AMARO",
      description:
        "Graduação em Ciência da Computação, com estudos voltados à programação, desenvolvimento de sistemas, arquitetura de software, bancos de dados e automação.",
      tags: [
        "Software Engineering",
        "Programming",
        "Database Systems",
        "Systems Architecture",
      ],
      footerLeft: "UNDERGRADUATE DEGREE",
      footerRight: "UNINOVE",
    },
    {
      id: "edu-002",
      indexLabel: "EDUCATION / 02",
      reference: "AR.EDU.02",
      status: "COMPLETED",
      title: "Graphic Design",
      subtitle: "UNINOVE / SANTO AMARO",
      description:
        "Formação superior tecnológica em Design Gráfico, abrangendo identidade visual, comunicação gráfica, composição, design editorial, tratamento de imagens e produção visual.",
      tags: [
        "Visual Identity",
        "Editorial Design",
        "Image Editing",
        "Visual Communication",
      ],
      footerLeft: "TECHNOLOGIST DEGREE",
      footerRight: "UNINOVE",
    },
    {
      id: "edu-003",
      indexLabel: "TECHNICAL / 01",
      reference: "AR.EDU.03",
      status: "COMPLETED",
      title: "Toolmaking",
      subtitle: "SENAI",
      description:
        "Formação técnica em ferramentaria, com conhecimentos em fabricação de moldes para injeção de plástico, usinagem convencional e CNC, eletroerosão, fabricação de eletrodos e processos industriais.",
      tags: [
        "Mold Making",
        "CNC Machining",
        "CAD/CAM",
        "EDM",
        "Industrial Manufacturing",
      ],
      footerLeft: "TECHNICAL TRAINING",
      footerRight: "SENAI",
    },
    {
      id: "edu-004",
      indexLabel: "TECHNICAL / 02",
      reference: "AR.EDU.04",
      status: "COMPLETED",
      title: "3D Metrology",
      subtitle: "CAM2 MEASURE 10.6",
      description:
        "Treinamento em metrologia tridimensional computacional, com utilização de software de medição e braço de medição tridimensional.",
      tags: [
        "CAM2 Measure 10.6",
        "3D Measurement",
        "Dimensional Inspection",
        "Measurement Arm",
      ],
      footerLeft: "SPECIALIZED TRAINING",
      footerRight: "METROLOGY",
    },
    {
      id: "edu-005",
      indexLabel: "DISTINCTION / 01",
      reference: "AR.EDU.05",
      status: "RECOGNITION",
      title: "Academic Distinction",
      subtitle: "TECHNICAL TRAINING",
      description:
        "Reconhecido como melhor aluno da turma, com desempenho acadêmico de destaque e premiação de um paquímetro.",
      tags: [
        "Top Student",
        "Academic Excellence",
        "Technical Achievement",
      ],
      footerLeft: "ACADEMIC RECOGNITION",
      footerRight: "DISTINCTION / 01",
    },
  ];

  return (
    <LayoutDoSite paginaAtiva="about">
      <div
        className={`
          about-bg-layer
          relative
          -mb-[100svh]
          min-h-dvh w-full
          overflow-x-clip
          bg-obsidian
          ${DEBUG_COLORS ? "ring-4 ring-inset ring-[#ff1e38]" : ""}
        `}
        style={
          {
            "--nav-height": "70px",
          } as CSSProperties
        }
      >
        {/* BACKGROUND ATMOSPHERE */}

        <span
          aria-hidden="true"
          className="
            pointer-events-none
            fixed inset-0 z-[2]
          "
          style={{
            background: `
              radial-gradient(
                ellipse 75% 42% at 50% 0%,
                color-mix(
                  in srgb,
                  var(--color-industrial-amber) 30%,
                  transparent
                ),
                transparent 65%
              ),
              radial-gradient(
                circle at 50% 55%,
                color-mix(
                  in srgb,
                  var(--color-machine-grey) 25%,
                  transparent
                ),
                color-mix(
                  in srgb,
                  var(--color-obsidian) 96%,
                  transparent
                ) 78%
              )
            `,
          }}
        />

        <div className="relative z-10 w-full px-4 pb-24 pt-4 md:px-6">

          {/* ==================================================
              PERSONAL PROFILE
          ================================================== */}

          <div
            className={`
              sticky z-[1]
              ${
                DEBUG_COLORS
                  ? "border-4 border-dashed border-[#ff1e38] bg-[#2a070c]"
                  : ""
              }
            `}
            style={{
              top: `calc(var(--nav-height, 70px) + ${GAP_BELOW_NAV}px)`,
              height: `calc(100dvh - var(--nav-height, 70px) - ${GAP_BELOW_NAV + 16}px)`,
            }}
          >
            <TerminalWindow
              indexLabel="0001 / PERSONAL PROFILE INDEX"
              reference="AR.001"
              status="ONLINE"
              fullViewport
              frameVariant="neutral"
              footerLeft="PERSONAL RECORD / ACTIVE"
              footerRight="NODE / OVERVIEW"
              className={
                DEBUG_COLORS
                  ? "w-full bg-transparent !border-transparent !shadow-none"
                  : "w-full"
              }
            >
              <div className="
                grid min-h-0 gap-8
                lg:h-full lg:grid-cols-12
                lg:items-stretch lg:gap-0
              ">

                {/* ASCII GRAPHIC — LEFT */}

                <div className="
                  relative flex min-h-0 min-w-0 w-full
                  items-center justify-center overflow-hidden
                  lg:col-span-6 lg:h-full
                  lg:[container-type:size]
                ">
                  <pre
                    aria-label="ASCII logo"
                    className="
                      m-0 block
                      max-h-full max-w-full
                      overflow-hidden
                      whitespace-pre select-none
                      font-mono font-light
                      text-[clamp(5px,0.55vw,10px)]
                      lg:text-[clamp(3px,min(1.15cqw,1.25cqh),12px)]
                      leading-[1.2]
                      tracking-normal
                      text-industrial-amber/80
                    "
                    dangerouslySetInnerHTML={{
                      __html: ASCII_LOGO.replace(
                        /#[0-9a-fA-F]{6}/g,
                        "currentColor",
                      ),
                    }}
                  />

                  <span className="
                    absolute bottom-4 left-4
                    terminal-meta opacity-40
                  ">
                    FIG. 01 / SYSTEM CORE
                  </span>
                </div>

                {/* CONTENT — RIGHT */}

                <div className="
                  flex flex-col justify-between gap-5
                  lg:col-span-6 lg:h-full lg:min-h-0
                  lg:py-1 lg:pb-10 lg:pl-12
                ">
                  <div className="flex flex-col gap-5">

                    {/* TECHNOLOGIES */}

                    <section>
                      <span className="
                        terminal-label
                        text-[8px]
                        text-industrial-amber
                      ">
                        01 / TECHNOLOGIES
                      </span>

                      <div className="mt-2 flex flex-wrap gap-1">
                        {[
                          "Java",
                          "Python",
                          "PHP",
                          "C#",
                          "Rust",
                          "JavaScript",
                          "TypeScript",
                          "HTML",
                          "CSS",
                          "SQL",
                          ".NET",
                          "React",
                          "Next.js",
                          "Tailwind",
                          "Flask",
                          "Axum",
                          "REST API",
                          "MySQL",
                          "SQLite",
                          "SQLx",
                          "MVC",
                          "Git",
                        ].map((item) => (
                          <span
                            key={item}
                            className="
                              border border-industrial-amber/25
                              px-1.5 py-0.5
                              font-mono text-[8px]
                              text-warm-ash/65
                            "
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </section>

                    {/* SOFTWARE */}

                    <section>
                      <span className="
                        terminal-label
                        text-[8px]
                        text-industrial-amber
                      ">
                        02 / SOFTWARE & TOOLS
                      </span>

                      <div className="mt-2 flex flex-wrap gap-1">
                        {[
                          "VS Code",
                          "GitHub",
                          "MySQL Workbench",
                          "XAMPP",
                          "Photoshop",
                          "Illustrator",
                          "InDesign",
                          "Affinity",
                          "Cinema 4D",
                          "Vegas Pro",
                        ].map((item) => (
                          <span
                            key={item}
                            className="
                              border border-warm-ash/20
                              px-1.5 py-0.5
                              font-mono text-[8px]
                              text-warm-ash/55
                            "
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </section>

                    {/* ACADEMIC */}

                    <section className="
                      border-t border-machine-grey/35
                      pt-3
                    ">
                      <span className="
                        terminal-label
                        text-[8px]
                        text-industrial-amber
                      ">
                        03 / ACADEMIC & TECHNICAL RECORD
                      </span>

                      <div className="mt-2 space-y-2 font-mono text-[8px]">

                        <div className="
                          flex flex-wrap items-center
                          justify-between gap-2
                        ">
                          <div>
                            <p className="text-warm-ash/80">
                              COMPUTER SCIENCE
                            </p>
                            <p className="text-machine-grey">
                              UNINOVE / SANTO AMARO
                            </p>
                          </div>

                          <span className="text-industrial-amber/70">
                            IN PROGRESS
                          </span>
                        </div>

                        <div className="
                          flex flex-wrap items-center
                          justify-between gap-2
                        ">
                          <div>
                            <p className="text-warm-ash/80">
                              GRAPHIC DESIGN
                            </p>
                            <p className="text-machine-grey">
                              UNINOVE / SANTO AMARO
                            </p>
                          </div>

                          <span className="text-industrial-amber/70">
                            COMPLETED
                          </span>
                        </div>

                        <div className="
                          flex flex-wrap items-center
                          justify-between gap-2
                        ">
                          <div>
                            <p className="text-warm-ash/80">
                              FERRAMENTARIA
                            </p>
                            <p className="text-machine-grey">
                              SENAI
                            </p>
                          </div>

                          <span className="text-industrial-amber/70">
                            COMPLETED
                          </span>
                        </div>

                      </div>
                    </section>
                  </div>

                  {/* DOWNLOAD */}

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="/cv.pdf"
                      download
                      className="
                        flex items-center justify-between gap-5
                        border border-industrial-amber
                        bg-industrial-amber
                        px-6 py-4
                        font-mono text-[10px] tracking-wider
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
            </TerminalWindow>
          </div>

          {/* ==================================================
              EXPERIENCE
          ================================================== */}

          <StickyLayerStack
            sectionLabel="NODE VIEW // PROFESSIONAL EXPERIENCE"
            items={experienceNodes}
            baseZIndex={20}
            debugColors={DEBUG_COLORS}
          />

          {/* ==================================================
              AREAS OF EXPERTISE
          ================================================== */}

          <StickyLayerStack
            sectionLabel="NODE VIEW // AREAS OF EXPERTISE"
            items={disciplineNodes}
            baseZIndex={120}
            debugColors={DEBUG_COLORS}
          />

          {/* ==================================================
              ACADEMIC & TECHNICAL RECORD
          ================================================== */}

          <StickyLayerStack
            sectionLabel="NODE VIEW // ACADEMIC & TECHNICAL RECORD"
            items={academicNodes}
            baseZIndex={220}
            debugColors={DEBUG_COLORS}
          />

          {/* STICKY RUNWAY */}

          <div
            aria-hidden="true"
            className="pointer-events-none h-[100svh] w-full"
          />
        </div>
      </div>
    </LayoutDoSite>
  );
}
