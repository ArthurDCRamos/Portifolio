
import type { Project as Projeto } from "@/types/project";

import CartaoProjeto  from "./ProjectCard";

// ============================================================
// PROPRIEDADES
// ============================================================

interface PropriedadesGradeProjetos {
  projetos: Projeto[];
}

// ============================================================
// GRADE DE PROJETOS
// ============================================================

export default function GradeProjetos({
  projetos,
}: PropriedadesGradeProjetos) {
  const quantidadeProjetos = String(projetos.length).padStart(2, "0");

  return (
    <section
      className="terminal-frame w-full overflow-hidden"
      aria-label="Arquivo de projetos"
    >

      {/* CABECALHO DO ARQUIVO */}

      <div
        className="
          terminal-cell
          terminal-divider-x
          flex items-center justify-between
          gap-4
        "
      >
        <span className="terminal-label">
          PROJECT ARCHIVE / 01
        </span>

        <span className="terminal-meta">
          ENTRIES: {quantidadeProjetos}
        </span>
      </div>

      {/* GRADE DE PROJETOS */}

      <div
        className="
          portfolio-grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
          gap-4
          lg:gap-6
          py-4
        "
      >
        {projetos.map((projeto, indice) => (
          <div
            key={projeto.id}
            className="
              min-w-0
              border-t border-machine-grey/20
              pt-3
            "
          >

            {/* IDENTIFICACAO DO PROJETO */}

            <div className="mb-2 flex items-center justify-between">
              <span className="terminal-label">
                RECORD / {String(indice + 1).padStart(3, "0")}
              </span>

              <span className="terminal-meta">
                {projeto.year}
              </span>
            </div>

            {/* CARTAO DO PROJETO */}

            <CartaoProjeto 
              projeto={projeto}
              variante="grade"
            />

          </div>
        ))}
      </div>

      {/* RODAPE DO ARQUIVO */}

      <div
        className="
          terminal-cell
          border-t border-machine-grey/25
          flex items-center justify-between
          gap-4
        "
      >
        <span className="terminal-meta">
          ARCHIVE / PROJECT COLLECTION
        </span>

        <span className="terminal-label">
          TOTAL RECORDS: {quantidadeProjetos}
        </span>
      </div>

    </section>
  );
}
