import Link from "next/link";

import SceneLoader from "@/components/experience/SceneLoader";
import { HeroCalendar } from "./HeroCalender";

export default function HomeHero() {
  return (
    <section className="presentation-section relative isolate overflow-hidden pt-[calc(var(--site-header-h,4.5rem)+0.75rem)]">
      {/* Efeitos locais de teste (sem depender do globals.css) */}
      <style>{`
  .hero-bloom-title {
    text-shadow:
      0 0 6px rgba(235, 228, 216, 0.35),
      0 0 18px rgba(217, 154, 66, 0.28),
      0 0 38px rgba(217, 154, 66, 0.14);
  }
  .hero-bloom-copy {
    text-shadow:
      0 0 5px rgba(217, 154, 66, 0.22),
      0 0 14px rgba(217, 154, 66, 0.10);
  }
  .hero-bloom-green {
    text-shadow:
      0 0 6px rgba(74, 222, 128, 0.45),
      0 0 16px rgba(74, 222, 128, 0.18);
  }
  .hero-link-secondary:hover {
    text-shadow:
      0 0 8px rgba(217, 154, 66, 0.45),
      0 0 20px rgba(217, 154, 66, 0.18);
  }
`}</style>

      {/* 3D BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <SceneLoader />
      </div>

      {/* CONTRAST LAYER + VINHETA DE VISOR */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: `
            radial-gradient(circle at 68% 50%, transparent 34%, rgba(8, 9, 10, 0.68) 100%),
            linear-gradient(
              90deg,
              rgba(8,9,10,.94) 0%,
              rgba(8,9,10,.78) 3%,
              rgba(8,9,10,.20) 7%,
              rgba(8,9,10,.05) 10%
            )
          `,
        }}
      />

      {/* SCANLINES SUBTIS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] opacity-30"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              rgba(0, 0, 0, 0.24) 0px,
              rgba(0, 0, 0, 0.24) 1px,
              transparent 1px,
              transparent 3px
            )
          `,
        }}
      />

      {/* EDITORIAL GRID */}
      <div className="
        portfolio-grid
        relative z-10
        h-full
        grid-cols-4
        grid-rows-[minmax(0,1fr)_auto]
        md:grid-cols-8
        lg:grid-cols-12
        py-7 md:py-9 lg:py-10
      ">

        {/* MAIN TERMINAL PANEL */}
        <div className="
          col-span-4
          md:col-span-5
          lg:col-span-5
          row-start-1
          self-start
        ">

          {/* COMPLETE TERMINAL FRAME */}
          <div className="
            relative
            border border-industrial-amber/40
            bg-obsidian/55
            shadow-[8px_8px_0_rgba(0,0,0,0.45)]
          ">
            <span aria-hidden="true" className="pointer-events-none absolute -left-[2px] -top-[2px] h-2.5 w-2.5 border-l-2 border-t-2 border-amber-light" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-[2px] -top-[2px] h-2.5 w-2.5 border-r-2 border-t-2 border-amber-light" />
            <span aria-hidden="true" className="pointer-events-none absolute -left-[2px] -bottom-[2px] h-2.5 w-2.5 border-b-2 border-l-2 border-amber-light" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-[2px] -bottom-[2px] h-2.5 w-2.5 border-b-2 border-r-2 border-amber-light" />

            {/* PANEL HEADER / LABEL */}
            <div className="
              flex min-h-8
              items-start justify-between
              gap-3
            ">

              {/* NEGATIVE LABEL */}
              <span className="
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
              ">
                0001 / PERSONAL PROFILE INDEX
              </span>

              {/* PANEL IDENTIFIER */}
              <span className="
                shrink-0
                px-3 pt-2
                font-mono
                text-[9px]
                tracking-wider
                text-machine-grey
                hero-glow-subtle
              ">
                AR.001
              </span>

            </div>

            {/* MAIN CONTENT */}
            <div className="
              terminal-cell
              flex flex-col gap-3.5
              @container flex
              flex-col
            ">

              <h1 className="
                w-full whitespace-nowrap
                font-display font-medium
                leading-[1.18]
                tracking-[-0.03em]
                text-warm-ash
                text-[clamp(1.5rem,3.1vw,4.75rem)]
                hero-bloom-title
                
              ">
                ARTHUR DC RAMOS
              </h1>

              <p className="
                max-w
                font-sans
                text-sm leading-7
                text-warm-ash/60
                hero-bloom-copy
              ">
                Desenvolvedor de software · Design gráfico · Modelagem 3D
              </p>

              <HeroCalendar username="ArthurDCRamos" />

            </div>
            

            {/* PANEL ACTIONS */}
            <div className="
              grid grid-cols-2
              border-t border-industrial-amber/40
            ">
              

              <Link
                href="/projects/"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)",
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
                
                VIEW PROJECTS
                <span>↗</span>
              </Link>

              <Link
                href="/about/"
                className="
                  hero-link-secondary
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
                ABOUT ME
                <span>↗</span>
              </Link>

            </div>

          </div>

        </div>

        {/* EDITORIAL FOOTER */}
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
          <div
            className="
              terminal-cell
              terminal-divider-y
              flex items-center
            "
          >
            <span className="terminal-meta hero-glow-subtle">
              © 2026 ARTHUR DC RAMOS
            </span>
          </div>

          {/* DISCIPLINES */}
          <div
            className="
              terminal-cell
              md:terminal-divider-y
              flex items-center
            "
          >
            <span
              className="
                font-mono text-[9px]
                tracking-wider
                text-warm-ash/50
                hero-glow-subtle
              "
            >
              SOFTWARE / DESIGN / ENGINEERING
            </span>
          </div>

          {/* STATUS */}
          <div
            className="
              hidden md:flex
              items-center justify-end
              terminal-cell
            "
          >
            <span className="terminal-status text-signal-green hero-bloom-green">
              <span
                className="
                  h-1.5 w-1.5
                  bg-signal-green
                "
              />

              CORE / ONLINE
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}
