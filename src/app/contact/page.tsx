import type { Metadata } from "next";
import type { CSSProperties } from "react";

import ContactChannelPanel from "@/components/contact/ContactChannelPanel";
import ContactWireframeCanvas from "@/components/contact/ContactWireframeCanvas";
import LayoutDoSite from "@/components/interface/LayoutDoSite";

export const metadata: Metadata = {
  title: "Contact | Arthur DC Ramos",
  description: "Contato profissional e colaborações.",
};

// Edite aqui a altura da section no desktop (ex: "100dvh", "92dvh", "calc(100dvh - 96px)")
const contactSectionStyle = {
  "--contact-h": "calc(100dvh - 96px)",
} as CSSProperties;

export default function ContactPage() {
  return (
    <LayoutDoSite paginaAtiva="contact">
      <section
        style={contactSectionStyle}
        className="
          w-full
          min-h-dvh
          lg:h-[var(--contact-h)]
          lg:min-h-0
          flex flex-col
          py-4 md:py-6
        "
      >
        <div
          className="
            portfolio-grid
            flex-1
            min-h-0
            grid-cols-4
            md:grid-cols-8
            lg:grid-cols-12
            grid-rows-[minmax(0,1fr)]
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
              h-full
              min-h-0
            "
          >
            {/* PRIMARY INFORMATION */}
            <div
              className="
                relative
                overflow-hidden
                col-span-4
                md:col-span-5
                lg:col-span-8
                border border-industrial-amber/80
                bg-obsidian/55
                flex flex-col
                h-full
                min-h-[380px] lg:min-h-0
              "
            >
              <ContactWireframeCanvas />

              {/* Vignette sutil para manter leitura sobre a cidade */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-obsidian/80 via-obsidian/25 to-obsidian/45"
              />

              {/* PANEL HEADER */}
              <div className="relative z-10 flex min-h-8 items-start justify-between gap-3">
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
                  flex flex-1 flex-col justify-between
                  gap-4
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
                  border-t border-industrial-amber/40
                  px-5 py-3 md:px-7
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
                h-full
                min-h-0
                overflow-y-auto
              "
            >
              {/* PANEL HEADER */}
              <div className="flex min-h-8 items-start justify-between gap-3 shrink-0">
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

              <ContactChannelPanel />
            </div>
          </div>
        </div>
      </section>
    </LayoutDoSite>
  );
}