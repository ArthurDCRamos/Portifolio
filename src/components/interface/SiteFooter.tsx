import Link from "next/link";

import {
  areasAtuacaoRodape,
  informacoesRodape,
  linksNavegacaoRodape,
} from "./dados-rodape";

export default function RodapeSite() {
  return (
    <footer className="rodape-site secao-encaixe-site relative z-20 isolate flex min-h-svh w-full items-start bg-obsidian text-warm-ash">

      <div className="w-full px-6 pt-16 pb-12 md:px-10 md:pt-20 lg:px-16">

        <div className="w-full">

          {/* CONTEUDO PRINCIPAL */}

          <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">

            {/* IDENTIDADE */}

            <section className="flex flex-col items-start">

              <span className="terminal-label">
                IDENTITY / 01
              </span>

              <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] text-warm-ash sm:text-5xl lg:text-6xl">
                ARTHUR DC RAMOS
              </h2>

              <span className="mt-4 font-mono text-[10px] tracking-[0.18em] text-industrial-amber">
                SOFTWARE · DESIGN · SYSTEMS
              </span>

              <p className="mt-7 font-sans text-sm leading-7 text-warm-ash/55">
                Engineering and visual systems for computational
                experiences.
              </p>

              {/* AREAS DE ATUACAO */}

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                {areasAtuacaoRodape.map((area, indice) => (
                  <span
                    key={area}
                    className="font-mono text-[9px] tracking-[0.14em] text-machine-grey"
                  >
                    {area}

                    {indice !== areasAtuacaoRodape.length - 1 && (
                      <span className="ml-4 text-industrial-amber/60">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>

              {/* STATUS DO SISTEMA */}

              <div className="mt-12 flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-industrial-amber" />

                <span className="font-mono text-[9px] tracking-[0.15em] text-industrial-amber">
                  CORE / ONLINE
                </span>
              </div>

            </section>

            {/* NAVEGACAO */}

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
                aria-label="Navegação do rodapé"
                className="mt-8 flex flex-col items-start gap-5"
              >
                {linksNavegacaoRodape.map((item) => (
                  <Link
                    key={item.codigo}
                    href={item.endereco}
                    className="group flex items-center gap-5 transition-colors duration-300"
                  >
                    <span className="font-mono text-[10px] tracking-wider text-machine-grey transition-colors duration-300 group-hover:text-industrial-amber">
                      {item.codigo}
                    </span>

                    <span className="font-display text-xl font-medium tracking-[0.04em] text-warm-ash transition-colors duration-300 group-hover:text-industrial-amber sm:text-2xl">
                      {item.rotulo}
                    </span>

                    <span className="translate-y-0.5 text-sm text-industrial-amber opacity-0 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100">
                      ↗
                    </span>
                  </Link>
                ))}
              </nav>

            </section>

          </div>

          {/* INFORMACOES INFERIORES */}

          <div className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-8">

            {informacoesRodape.map((informacao) => (
              <div
                key={informacao.rotulo}
                className="flex flex-col items-start gap-2"
              >
                <span className="terminal-meta text-industrial-amber/80">
                  {informacao.rotulo}
                </span>

                <span
                  className={
                    "destaque" in informacao && informacao.destaque
                      ? "font-mono text-[9px] tracking-wider text-industrial-amber/50"
                      : "terminal-meta"
                  }
                >
                  {informacao.valor}
                </span>
              </div>
            ))}

          </div>

        </div>
      </div>

    </footer>
  );
}
