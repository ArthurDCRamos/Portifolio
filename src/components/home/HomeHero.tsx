
import Link from "next/link";

import SceneLoader from "@/components/experience/SceneLoader";

export default function HomeHero() {
  return (
    <section className="presentation-section relative isolate">

      {/* 3D BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <SceneLoader />
      </div>

      {/* CONTRAST LAYER */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: `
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
          self-center
        ">

          {/* COMPLETE TERMINAL FRAME */}
          <div className="
            relative
            border border-industrial-amber/100
            bg-obsidian/55
            shadow-[8px_8px_0_rgba(0,0,0,0.45)]
          ">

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
              ">
                AR.001
              </span>

            </div>

            {/* MAIN CONTENT */}
            <div className="
              terminal-cell
              flex flex-col gap-5
            ">

              <h1 className="
                font-display
                text-4xl font-medium
                leading-[1.08]
                tracking-[-0.055em]
                text-warm-ash
                sm:text-5xl
                lg:text-6xl
              ">
                ARTHUR DC RAMOS
              </h1>

              <p className="
                max-w-md
                font-sans
                text-sm leading-7
                text-warm-ash/60
              ">
                Desenvolvedor de software · Design gráfico · Modelagem 3D
              </p>

            </div>

            {/* PANEL ACTIONS */}
            <div className="
              grid grid-cols-2
              border-t border-industrial-amber/40
            ">

              <Link
                href="/projects/"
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
            <span className="terminal-meta">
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
            <span className="terminal-status text-signal-green">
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
