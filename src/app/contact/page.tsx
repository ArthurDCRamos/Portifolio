
import type { Metadata } from "next";
import type { CSSProperties } from "react";

import ContactChannelPanel from "@/components/contact/ContactChannelPanel";
import ContactWireframeCanvas from "@/components/contact/ContactWireframeCanvas";
import LayoutDoSite from "@/components/interface/LayoutDoSite";

export const metadata: Metadata = {
  title: "Contact | Arthur DC Ramos",
  description: "Contato profissional e colaborações.",
};

// Edite aqui a altura da section no desktop.
const contactSectionStyle = {
  "--contact-h": "calc(100dvh - 96px)",
} as CSSProperties;

export default function ContactPage() {
  return (
    <LayoutDoSite paginaAtiva="contact">
      <section
        style={contactSectionStyle}
        className="
          flex w-full flex-col
          min-h-dvh
          py-4 md:py-6
          lg:h-[var(--contact-h)]
          lg:min-h-0
        "
      >
        <div
          className="
            portfolio-grid
            grid flex-1
            min-h-0
            grid-cols-4
            grid-rows-[minmax(0,1fr)]
            md:grid-cols-8
            lg:grid-cols-12
          "
        >
          {/* ==================================================
              MAIN CONTACT PANEL
          ================================================== */}

          <div
            className="
              col-span-4
              grid h-full min-h-0 grid-cols-4 gap-0
              md:col-span-8 md:grid-cols-8
              lg:col-span-12 lg:grid-cols-12
            "
          >
            {/* ==================================================
                PRIMARY INFORMATION
            ================================================== */}

            <div
              className="
                neutral-frame
                relative isolate
                col-span-4
                flex h-full min-h-[380px] flex-col
                overflow-hidden
                bg-obsidian/50
                backdrop-blur-xs
                md:col-span-5
                lg:col-span-8
                lg:min-h-0
              "
            >
              {/* CANTONEIRAS EXTERNAS */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute -left-px -top-px z-20
                  h-2 w-2
                  border-l-2 border-t-2
                  border-machine-grey/80
                "
              />

              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute -bottom-px -left-px z-20
                  h-2 w-2
                  border-b-2 border-l-2
                  border-machine-grey/80
                "
              />

              {/* CANTONEIRAS INTERNAS — MOBILE */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute -right-px -top-px z-20
                  h-2 w-2
                  border-r-2 border-t-2
                  border-machine-grey/80
                  md:hidden
                "
              />

              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute -bottom-px -right-px z-20
                  h-2 w-2
                  border-b-2 border-r-2
                  border-machine-grey/80
                  md:hidden
                "
              />

              {/* WIREFRAME */}

              <ContactWireframeCanvas />

              {/* VIGNETTE */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0 z-[1]
                  bg-gradient-to-t
                  from-obsidian/80
                  via-obsidian/25
                  to-obsidian/45
                "
              />

              {/* PANEL HEADER */}

              <div
                className="
                  relative z-10
                  flex min-h-8 shrink-0
                  items-start justify-between gap-3
                  border-b border-machine-grey/25
                "
              >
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
                  relative z-10
                  terminal-cell
                  flex flex-1 flex-col
                  justify-between gap-4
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
                    lg:text-4xl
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
                    font-mono
                    text-sm leading-6
                    text-warm-ash/70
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
                  relative z-10
                  border-t border-machine-grey/25
                  px-5 py-3 md:px-7
                  font-mono text-[10px]
                  tracking-wider
                  text-machine-grey
                "
              >
                CONTACT / PROFESSIONAL INQUIRIES
              </div>
            </div>

            {/* ==================================================
                CONNECTION INFORMATION
            ================================================== */}

            <div
              className="
                neutral-frame
                relative isolate
                col-span-4
                h-full min-h-0
                overflow-hidden
                bg-obsidian/50
                backdrop-blur-xs
                md:col-span-3
                md:border-l-0
                lg:col-span-4
              "
            >
              {/* CANTONEIRAS EXTERNAS */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute -right-px -top-px z-20
                  h-2 w-2
                  border-r-2 border-t-2
                  border-machine-grey/80
                "
              />

              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute -bottom-px -right-px z-20
                  h-2 w-2
                  border-b-2 border-r-2
                  border-machine-grey/80
                "
              />

              {/* CANTONEIRAS INTERNAS — MOBILE */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute -left-px -top-px z-20
                  h-2 w-2
                  border-l-2 border-t-2
                  border-machine-grey/80
                  md:hidden
                "
              />

              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute -bottom-px -left-px z-20
                  h-2 w-2
                  border-b-2 border-l-2
                  border-machine-grey/80
                  md:hidden
                "
              />

              {/* SCROLLABLE CONTENT */}

              <div
                className="
                  relative z-10
                  flex h-full min-h-0
                  flex-col overflow-y-auto
                "
              >
                {/* PANEL HEADER */}

                <div
                  className="
                    flex min-h-8 shrink-0
                    items-start justify-between gap-3
                    border-b border-machine-grey/25
                  "
                >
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

                {/* CHANNELS */}

                <ContactChannelPanel />
              </div>
            </div>
          </div>
        </div>
      </section>
    </LayoutDoSite>
  );
}
