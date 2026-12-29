
import Link from "next/link";

import type { Project as Projeto } from "@/types/project";

import ArteProjeto from "./ProjectArtwork";
import { rotulosStatusProjeto } from "./project-utils";

interface PropriedadesCartaoProjeto {
  projeto: Projeto;
  variante?: "grade" | "carrossel";
}

export default function CartaoProjeto({
  projeto,
  variante = "grade",
}: PropriedadesCartaoProjeto) {
  const chaveStatus =
    projeto.status in rotulosStatusProjeto
      ? projeto.status
      : "completed";

  return (
    <article
      className={`cartao-projeto cartao-projeto--${variante}`}
    >
      {/* DETALHES DOS CANTOS */}
      <span
        aria-hidden="true"
        className="cartao-projeto__canto cartao-projeto__canto--superior-esquerdo"
      />
      <span
        aria-hidden="true"
        className="cartao-projeto__canto cartao-projeto__canto--superior-direito"
      />
      <span
        aria-hidden="true"
        className="cartao-projeto__canto cartao-projeto__canto--inferior-esquerdo"
      />
      <span
        aria-hidden="true"
        className="cartao-projeto__canto cartao-projeto__canto--inferior-direito"
      />

      <Link
        href={`/projects/${projeto.slug}/`}
        className="cartao-projeto__link"
      >
        {/* IDENTIFICAÇÃO */}
        <div className="cartao-projeto__cabecalho">
          <span className="cartao-projeto__identificacao">
            PROJECT / RECORD
          </span>

          <span
            className={`cartao-projeto__status cartao-projeto__status--${chaveStatus}`}
          >
            {rotulosStatusProjeto[chaveStatus]}
          </span>
        </div>

        {/* ARTE DO PROJETO */}
        <ArteProjeto projeto={projeto} />

        {/* TÍTULO */}
        <div className="cartao-projeto__titulo-area">
          <h3 className="cartao-projeto__titulo">
            {projeto.title}
          </h3>
        </div>

        {/* CONTEÚDO EXPANSÍVEL */}
        <div className="cartao-projeto__conteudo">
          <div className="cartao-projeto__conteudo-interno">

            {/* DESCRIÇÃO */}
            <div className="cartao-projeto__descricao-area">
              <p className="cartao-projeto__descricao">
                {projeto.summary ||
                  "Sem descrição informada no repositório."}
              </p>
            </div>

            {/* TECNOLOGIAS */}
            <div className="cartao-projeto__tecnologias">
              <span className="cartao-projeto__rotulo-tecnologias">
                TECHNOLOGIES / STACK
              </span>

              <div className="cartao-projeto__lista-tecnologias">
                {projeto.technologies.slice(0, 4).map((tecnologia) => (
                  <span
                    key={tecnologia}
                    className="cartao-projeto__tecnologia"
                  >
                    {tecnologia}
                  </span>
                ))}
              </div>
            </div>

            {/* AÇÃO */}
            <div className="cartao-projeto__acao">
              <span>EXPLORE PROJECT</span>

              <span className="cartao-projeto__seta">
                ↗
              </span>
            </div>

          </div>
        </div>
      </Link>
    </article>
  );
}
