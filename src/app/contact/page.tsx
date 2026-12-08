
import type { Metadata } from "next";

import SiteLayout from "@/components/interface/SiteLayout";

export const metadata: Metadata = {
  title: "Contact | Arthur D. Ramos",
  description: "Contato profissional e colaborações.",
};

export default function ContactPage() {
  return (
    <SiteLayout activePage="contact">
      <section className="w-full py-8 md:py-12 lg:py-16">
        <div
          className="
            portfolio-grid
            grid-cols-4
            md:grid-cols-8
            lg:grid-cols-12
            gap-y-8
          "
        >
          {/* MAIN CONTACT PANEL */}
          <div
            className="
              col-span-4
              md:col-span-8
              lg:col-span-12
              grid grid-cols-4
              md:grid-cols-8
              lg:grid-cols-12
              gap-0
            "
          >
            {/* PRIMARY INFORMATION */}
            <div
              className="
                relative
                col-span-4
                md:col-span-5
                lg:col-span-8
                border border-industrial-amber/80
                bg-obsidian/55
                flex flex-col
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
                  0002 / CONNECTION INTERFACE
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

              {/* MAIN CONTENT */}
              <div
                className="
                  terminal-cell
                  flex flex-1 flex-col justify-center
                  gap-5
                "
              >
                <h1
                  className="
                    font-display
                    text-5xl font-medium
                    leading-[0.98]
                    tracking-[-0.055em]
                    text-warm-ash
                    sm:text-6xl
                    lg:text-7xl
                  "
                >
                  Let&apos;s build
                  <br />
                  <span className="text-industrial-amber">
                    something.
                  </span>
                </h1>

                <p
                  className="
                    max-w-lg
                    font-sans
                    text-sm leading-7
                    text-warm-ash/60
                  "
                >
                  Estou aberto a oportunidades profissionais,
                  colaborações e novos desafios na área de tecnologia
                  e desenvolvimento.
                </p>
              </div>

              {/* PANEL FOOTER */}
              <div
                className="
                  border-t border-industrial-amber/40
                  px-5 py-4 md:px-7
                  font-mono text-[10px]
                  tracking-wider
                  text-machine-grey
                "
              >
                CONTACT / PROFESSIONAL INQUIRIES
              </div>
            </div>

            {/* CONNECTION INFORMATION */}
            <div
              className="
                relative
                col-span-4
                md:col-span-3
                lg:col-span-4
                border border-l-0
                border-industrial-amber/80
                bg-obsidian/55
                flex flex-col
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
                  0003 / NETWORK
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

              {/* MODULE CONTENT */}
              <div
                className="
                  terminal-cell
                  flex flex-1 flex-col justify-between
                  gap-10
                "
              >
                <div className="flex flex-col gap-2">
                  <span className="terminal-label">
                    CONNECTION NODE
                  </span>

                  <span className="terminal-meta">
                    PROFESSIONAL NETWORK
                  </span>
                </div>

                <div className="flex flex-col gap-4">
                  <div
                    className="
                      flex items-center gap-3
                      border border-industrial-amber/40
                      p-3
                    "
                  >
                    <span className="h-2 w-2 bg-industrial-amber" />

                    <span
                      className="
                        font-mono text-[10px]
                        tracking-wider
                        text-industrial-amber
                      "
                    >
                      CHANNELS / PENDING
                    </span>
                  </div>

                  <p
                    className="
                      font-sans
                      text-xs leading-6
                      text-warm-ash/45
                    "
                  >
                    Os canais de contato serão configurados
                    antes da publicação da versão pública.
                  </p>
                </div>

                <div className="border-t border-industrial-amber/40 pt-4">
                  <span className="terminal-meta">
                    NODE / NOT CONFIGURED
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CONTACT FOOTER INFORMATION */}
          <div
            className="
              col-span-4
              md:col-span-8
              lg:col-span-12
              grid grid-cols-2
              md:grid-cols-3
              border-t border-machine-grey/25
            "
          >
            {/* CATEGORY */}
            <div
              className="
                terminal-cell
                terminal-divider-y
                flex flex-col gap-2
                !pl-0
              "
            >
              <span className="terminal-label">
                CATEGORY / 01
              </span>

              <span className="terminal-meta">
                PROFESSIONAL CONTACT
              </span>
            </div>

            {/* PURPOSE */}
            <div
              className="
                terminal-cell
                md:terminal-divider-y
                flex flex-col gap-2
              "
            >
              <span className="terminal-label">
                PURPOSE / 02
              </span>

              <span className="terminal-meta">
                COLLABORATIONS & OPPORTUNITIES
              </span>
            </div>

            {/* ENVIRONMENT */}
            <div
              className="
                hidden md:flex
                terminal-cell
                flex-col gap-2
                !pr-0
              "
            >
              <span className="terminal-label">
                ENVIRONMENT / 03
              </span>

              <span className="terminal-status text-signal-green">
                <span className="h-1.5 w-1.5 bg-signal-green" />
                INTERFACE ACTIVE
              </span>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
