
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="h-screen w-full bg-obsidian">

      <div className="
        portfolio-grid
        terminal-frame
        h-full
        grid-cols-4
        md:grid-cols-8
        lg:grid-cols-12
        grid-rows-[minmax(0,1fr)_auto]
        gap-y-0
        py-8
      ">

        {/* MAIN EDITORIAL CONTENT */}
        <div className="
          col-span-4
          md:col-span-8
          lg:col-span-12
          row-start-1
          grid grid-cols-4
          md:grid-cols-8
          lg:grid-cols-12
          self-center
        ">

          {/* IDENTITY */}
          <div className="
            col-span-4
            md:col-span-8
            lg:col-span-4
            terminal-cell
            flex flex-col gap-4
            border-b md:border-b-0
            lg:terminal-divider-y
          ">

            <span className="terminal-label">
              IDENTITY / 01
            </span>

            <div className="flex flex-col gap-2">

              <h2 className="
                font-display
                text-2xl font-semibold
                tracking-tight
                text-warm-ash
              ">
                ARTHUR DC RAMOS
              </h2>

              <span className="terminal-meta">
                SOFTWARE · DESIGN · SYSTEMS
              </span>

            </div>

            <p className="
              max-w-xs
              font-sans text-xs
              leading-6
              text-warm-ash/45
            ">
              Engineering and visual systems
              for computational experiences.
            </p>

          </div>

          {/* NAVIGATION */}
          <div className="
            col-span-2
            md:col-span-4
            lg:col-span-4
            terminal-cell
            flex flex-col gap-5
            border-r border-machine-grey/25
          ">

            <span className="terminal-label">
              INDEX / 02
            </span>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col gap-4"
            >

              <Link href="/projects/" className="terminal-link">
                PROJECTS <span>↗</span>
              </Link>

              <Link href="/about/" className="terminal-link">
                ABOUT <span>↗</span>
              </Link>

              <Link href="/contact/" className="terminal-link">
                CONTACT <span>↗</span>
              </Link>

            </nav>

          </div>

          {/* DISCIPLINES */}
          <div className="
            col-span-2
            md:col-span-4
            lg:col-span-4
            terminal-cell
            flex flex-col gap-5
          ">

            <span className="terminal-label">
              DISCIPLINES / 03
            </span>

            <div className="flex flex-col gap-3">

              <span className="
                font-sans text-sm
                text-warm-ash/60
              ">
                Software Engineering
              </span>

              <span className="
                font-sans text-sm
                text-warm-ash/60
              ">
                Visual Design
              </span>

              <span className="
                font-sans text-sm
                text-warm-ash/60
              ">
                Automation & AI
              </span>

            </div>

          </div>

        </div>

        {/* BOTTOM INFORMATION GRID */}
        <div className="
          col-span-4
          md:col-span-8
          lg:col-span-12
          row-start-2
          grid grid-cols-2
          md:grid-cols-4
          border-t border-machine-grey/25
        ">

          {/* COPYRIGHT */}
          <div className="
            terminal-cell
            terminal-divider-y
            flex flex-col gap-2
            !pl-0
          ">

            <span className="terminal-label">
              COPYRIGHT
            </span>

            <span className="terminal-meta">
              © 2026 ARTHUR DC RAMOS
            </span>

          </div>

          {/* ENVIRONMENT */}
          <div className="
            terminal-cell
            terminal-divider-y
            flex flex-col gap-2
          ">

            <span className="terminal-label">
              ENVIRONMENT
            </span>

            <span className="terminal-status text-signal-green">
              <span className="h-1.5 w-1.5 bg-signal-green"/>
              CORE / ONLINE
            </span>

          </div>

          {/* LOCATION */}
          <div className="
            terminal-cell
            md:terminal-divider-y
            flex flex-col gap-2
          ">

            <span className="terminal-label">
              LOCATION
            </span>

            <span className="terminal-meta">
              SÃO PAULO / BR
            </span>

          </div>

          {/* DEVELOPMENT */}
          <div className="
            terminal-cell
            flex flex-col gap-2
            !pr-0
          ">

            <span className="terminal-label">
              DEVELOPMENT
            </span>

            <span className="terminal-meta">
              DESIGNED & DEVELOPED BY AR
            </span>

          </div>

        </div>

      </div>

    </footer>
  );
}
