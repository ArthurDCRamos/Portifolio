"use client";

import Link from "next/link";
import Image from "next/image";

type DiamondNodeProps = {
  label: string;
  code: string;
  href: string;
  featured?: boolean;
};

const disciplines = ["CODE", "DESIGN", "SYSTEMS", "MOTION"] as const;

function DiamondNode({
  label,
  code,
  href,
  featured = false,
}: DiamondNodeProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="group relative z-10 grid h-20 w-20 place-items-center"
    >
      <span
        className={`
          relative grid h-14 w-14 rotate-45 place-items-center
          border transition-all duration-300 ease-out
          ${
            featured
              ? "border-signal-red/75 bg-signal-red/10 group-hover:bg-signal-red/20"
              : "border-industrial-amber/45 bg-obsidian/85 group-hover:border-industrial-amber group-hover:bg-industrial-amber/10"
          }
          group-hover:scale-105
        `}
      >
        <span className="-rotate-45 flex flex-col items-center gap-0.5 text-center">
          <span className="font-mono text-[9px] leading-none tracking-[0.12em] text-industrial-amber">
            {code}
          </span>
          <span className="font-sans text-[7px] font-semibold leading-none tracking-[0.08em] text-warm-ash/85">
            {label}
          </span>
        </span>
      </span>
    </Link>
  );
}

export default function SiteFooter() {
  return (
    <footer className="relative isolate w-full bg-obsidian">
      {/* DECORATIVE PNG OVERLAY */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/Portifolio/images/footer-overlay.png"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-60 mix-blend-screen"
          style={{
            objectPosition: "center 40%",
            transform: "scale(1.1)",
          }}
        />
      </div>

      <div
        className="
          portfolio-grid terminal-frame
          relative z-10 grid grid-cols-4 gap-y-0 py-5
          md:grid-cols-8
          lg:grid-cols-12
        "
      >

        {/* TOP HUD BAR */}
        <div className="col-span-4 flex items-center justify-between border-b border-industrial-amber/30 pb-4 md:col-span-8 lg:col-span-12">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-7 w-7 shrink-0 rotate-45 place-items-center border border-signal-red/80 bg-signal-red/10">
              <span className="-rotate-45 font-mono text-[10px] font-semibold text-signal-red">
                AR
              </span>
            </span>

            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="font-display text-xs font-semibold tracking-[0.16em] text-industrial-amber">
                SYSTEM MONITOR
              </span>
              <span className="terminal-meta text-[9px]">
                PORTFOLIO INTERFACE / AR-001
              </span>
            </div>
          </div>

          <span className="hidden font-mono text-[9px] tracking-[0.14em] text-machine-grey sm:inline">
            END OF TRANSMISSION
          </span>
        </div>

        {/* MAIN HUD CONTENT */}
        <div className="col-span-4 grid grid-cols-4 items-center py-6 md:col-span-8 md:grid-cols-8 lg:col-span-12 lg:grid-cols-12">
          {/* IDENTITY */}
          <section className="col-span-4 flex flex-col gap-4 border-b border-industrial-amber/20 pb-6 md:col-span-4 md:border-b-0 md:border-r md:border-industrial-amber/25 md:pr-6 lg:col-span-6 lg:py-4 lg:pr-10">
            <span className="terminal-label">IDENTITY / 01</span>

            <div className="flex flex-col gap-1.5">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-warm-ash">
                ARTHUR DC RAMOS
              </h2>
              <span className="font-mono text-[10px] tracking-[0.15em] text-industrial-amber">
                SOFTWARE · DESIGN · SYSTEMS
              </span>
            </div>

            <p className="max-w-sm font-sans text-xs leading-6 text-warm-ash/55">
              Engineering and visual systems for computational experiences.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {disciplines.map((item) => (
                <span
                  key={item}
                  className="border border-machine-grey/30 bg-graphite/60 px-2 py-1 font-mono text-[9px] tracking-[0.12em] text-warm-ash/75"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          {/* NAVIGATION / DIAMOND CLUSTER */}
          <section className="col-span-4 flex flex-col items-center gap-4 pt-6 md:col-span-4 md:pt-0 lg:col-span-6 lg:py-4">
            <div className="w-full max-w-[15rem]">
              <span className="terminal-label">NAVIGATION / 02</span>
              <p className="mt-1 font-mono text-[9px] tracking-[0.1em] text-warm-ash/45">
                SELECT DESTINATION
              </p>
            </div>

            <div className="relative h-60 w-60">
              <svg
                aria-hidden="true"
                viewBox="0 0 240 240"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full"
                fill="none"
              >
                <path
                  d="M120 120 L120 40 M120 120 L40 120 M120 120 L200 120"
                  stroke="currentColor"
                  className="text-oxidized-copper/60"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="3"
                  fill="currentColor"
                  className="text-signal-red"
                />
              </svg>

              <div className="relative z-10 grid h-full w-full grid-cols-3 grid-rows-3 place-items-center">
                <div className="col-start-2 row-start-1">
                  <DiamondNode label="PROJECTS" code="01" href="/projects/" />
                </div>
                <div className="col-start-1 row-start-2">
                  <DiamondNode label="ABOUT" code="02" href="/about/" />
                </div>
                <div className="col-start-2 row-start-2">
                  <DiamondNode label="HOME" code="AR" href="/" featured />
                </div>
                <div className="col-start-3 row-start-2">
                  <DiamondNode label="CONTACT" code="03" href="/contact/" />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* BOTTOM INFORMATION STRIP */}
        <div className="col-span-4 grid grid-cols-2 border-t border-industrial-amber/30 md:col-span-8 md:grid-cols-4 lg:col-span-12">
          <div className="terminal-cell terminal-divider-y flex flex-col gap-2 !pl-0">
            {/* GRÁFICO RETO EM ÂMBAR APENAS ACIMA DO COPYRIGHT */}
            <div className="relative h-4 w-full overflow-hidden rounded-none border border-industrial-amber/40 bg-obsidian">
              <svg
                aria-hidden="true"
                className="h-full w-full"
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                height="100%"
              >
                <defs>
                  <pattern
                    id="amber-stripes-copyright"
                    width="14"
                    height="14"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <rect
                      x="0"
                      y="0"
                      width="6"
                      height="14"
                      className="fill-industrial-amber/45"
                    />
                  </pattern>
                </defs>
                <rect
                  width="100%"
                  height="100%"
                  fill="url(#amber-stripes-copyright)"
                />
              </svg>
            </div>

            <span className="terminal-label">COPYRIGHT</span>
            <span className="terminal-meta">© 2026 ARTHUR DC RAMOS</span>
          </div>

          <div className="terminal-cell terminal-divider-y flex flex-col gap-1.5">
            <span className="terminal-label">ENVIRONMENT</span>
            <span className="flex items-center gap-2 font-mono text-[9px] tracking-[0.1em] text-industrial-amber">
              <span className="h-1.5 w-1.5 rounded-full bg-industrial-amber" />
              CORE / ONLINE
            </span>
          </div>

          <div className="terminal-cell flex flex-col gap-1.5 md:border-r md:border-machine-grey/25">
            <span className="terminal-label">LOCATION</span>
            <span className="terminal-meta">SÃO PAULO / BR</span>
          </div>

          <div className="terminal-cell flex flex-col gap-1.5 !pr-0">
            <span className="terminal-label">DEVELOPMENT</span>
            <span className="terminal-meta">DESIGNED & DEVELOPED BY AR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}