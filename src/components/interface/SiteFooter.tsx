
"use client";

import Link from "next/link";

const disciplines = ["CODE", "DESIGN", "SYSTEMS", "MOTION"] as const;

const navigation = [
  { code: "01", label: "PROJECTS", href: "/projects/" },
  { code: "02", label: "ABOUT", href: "/about/" },
  { code: "03", label: "CONTACT", href: "/contact/" },
  { code: "AR", label: "HOME", href: "/" },
] as const;

export default function SiteFooter() {
  return (
    <footer className="relative z-20 isolate flex min-h-svh w-full items-start bg-obsidian text-warm-ash">

      <div className="w-full px-6 pt-16 pb-12 md:px-10 md:pt-20 lg:px-16">

        <div className="w-full">

          {/* MAIN CONTENT */}
          <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">

            {/* IDENTITY */}
            <section className="flex flex-col items-start">

              <span className="terminal-label">
                IDENTITY / 01
              </span>

              <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] text-warm-ash sm:text-5x1 lg:text-6xl">
                ARTHUR DC
                RAMOS
              </h2>

              <span className="mt-4 font-mono text-[10px] tracking-[0.18em] text-industrial-amber">
                SOFTWARE · DESIGN · SYSTEMS
              </span>

              <p className="mt-7 font-sans text-sm leading-7 text-warm-ash/55">
                Engineering and visual systems for computational
                experiences.
              </p>

              {/* DISCIPLINES */}
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                {disciplines.map((item, idx) => (
                  <span
                    key={item}
                    className="font-mono text-[9px] tracking-[0.14em] text-machine-grey"
                  >
                    {item}
                    {idx !== disciplines.length - 1 && (
                      <span className="ml-4 text-industrial-amber/60">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>

              {/* SYSTEM STATUS */}
              <div className="mt-12 flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-industrial-amber" />

                <span className="font-mono text-[9px] tracking-[0.15em] text-industrial-amber">
                  CORE / ONLINE
                </span>
              </div>

            </section>

            {/* NAVIGATION */}
            <section className="flex flex-col items-start">

              <span className="terminal-label">
                NAVIGATION / 02
              </span>

              <h3 className="mt-6 font-display text-2xl font-medium tracking-tight text-warm-ash">
                SELECT DESTINATION.
              </h3>

              <p className="mt-3 font-mono text-[9px] tracking-[0.12em] text-machine-grey">
                PORTFOLIO INTERFACE / AR-001
              </p>

              {/* LINKS */}
              <nav
                aria-label="Footer navigation"
                className="mt-8 flex flex-col items-start gap-5"
              >
                {navigation.map((item) => (
                  <Link
                    key={item.code}
                    href={item.href}
                    className="group flex items-center gap-5 transition-colors duration-300"
                  >
                    <span className="font-mono text-[10px] tracking-wider text-machine-grey transition-colors duration-300 group-hover:text-industrial-amber">
                      {item.code}
                    </span>

                    <span className="font-display text-xl font-medium tracking-[0.04em] text-warm-ash transition-colors duration-300 group-hover:text-industrial-amber sm:text-2xl">
                      {item.label}
                    </span>

                    <span className="translate-y-0.5 text-sm text-industrial-amber opacity-0 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100">
                      ↗
                    </span>
                  </Link>
                ))}
              </nav>

            </section>

          </div>

          {/* BOTTOM INFORMATION */}
          <div className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-8">

            <div className="flex flex-col items-start gap-2">
              <span className="terminal-meta text-industrial-amber/80">COPYRIGHT</span>
              <span className="terminal-meta">
                © 2026 ARTHUR DC RAMOS
              </span>
            </div>

            <div className="flex flex-col items-start gap-2">
              <span className="terminal-meta text-industrial-amber/80">LOCATION</span>
              <span className="terminal-meta">
                SÃO PAULO / BR
              </span>
            </div>

            <div className="flex flex-col items-start gap-2">
              <span className="terminal-meta text-industrial-amber/80">DEVELOPMENT</span>
              <span className="terminal-meta">
                DESIGNED & DEVELOPED BY AR
              </span>
            </div>

            <div className="flex flex-col items-start gap-2">
              <span className="terminal-meta text-industrial-amber/80">TRANSMISSION</span>
              <span className="font-mono text-[9px] tracking-wider text-industrial-amber/50">
                END OF TRANSMISSION
              </span>
            </div>

          </div>

        </div>
      </div>

    </footer>
  );
}
