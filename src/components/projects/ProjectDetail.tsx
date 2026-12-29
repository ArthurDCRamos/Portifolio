
import type { ReadmeSection as SecaoReadme } from "@/lib/github";
import type { Project as Projeto } from "@/types/project";

import ArteProjeto from "./ProjectArtwork";

type ProjetoComSecoes = Projeto & {
  readmeSections?: SecaoReadme[];
};

interface PropriedadesDetalheProjeto {
  projeto: ProjetoComSecoes;
}

export default function DetalheProjeto({
  projeto,
}: PropriedadesDetalheProjeto) {
  const secoesReadme = Array.isArray(projeto.readmeSections)
    ? projeto.readmeSections
    : [];

  const possuiSecoesReadme = secoesReadme.length > 0;

  return (
    <article className="detalhe-projeto">

      {/* IDENTIFICAÇÃO DO PROJETO */}
      <header className="detalhe-projeto__cabecalho">
        <p className="detalhe-projeto__identificacao">
          PROJECT / {projeto.category.toUpperCase()}
        </p>

        <h1 className="detalhe-projeto__titulo">
          {projeto.title}
        </h1>

        <p className="detalhe-projeto__resumo">
          {projeto.summary}
        </p>
      </header>

      {/* ARTE DO PROJETO */}
      <div className="detalhe-projeto__arte">
        <ArteProjeto projeto={projeto} />
      </div>

      {/* CONTEÚDO DO README */}
      {possuiSecoesReadme ? (
        <div className="detalhe-projeto__readme">
          {secoesReadme.map((secao) => (
            <section
              key={secao.id}
              className="detalhe-projeto__readme-secao"
            >
              <p className="detalhe-projeto__identificacao">
                {secao.code} / {secao.label}
              </p>

              <h2 className="detalhe-projeto__titulo-secao">
                {secao.title}
              </h2>

              <div
                className="detalhe-projeto__readme-html"
                dangerouslySetInnerHTML={{ __html: secao.html }}
              />
            </section>
          ))}
        </div>
      ) : (
        <>
          {/* VISÃO GERAL */}
          <section className="detalhe-projeto__secao-dupla">
            <div>
              <p className="detalhe-projeto__identificacao">
                01 / OVERVIEW
              </p>

              <h2 className="detalhe-projeto__titulo-secao">
                Project Overview
              </h2>
            </div>

            <p className="detalhe-projeto__texto">
              {projeto.overview}
            </p>
          </section>

          {/* DESAFIO E SOLUÇÃO */}
          <section className="detalhe-projeto__secao-dupla detalhe-projeto__desafio-solucao">
            <div>
              <p className="detalhe-projeto__identificacao">
                02 / CHALLENGE
              </p>

              <h2 className="detalhe-projeto__titulo-secundario">
                The Challenge
              </h2>

              <p className="detalhe-projeto__texto detalhe-projeto__texto--espacado">
                {projeto.challenge}
              </p>
            </div>

            <div>
              <p className="detalhe-projeto__identificacao">
                03 / SOLUTION
              </p>

              <h2 className="detalhe-projeto__titulo-secundario">
                The Solution
              </h2>

              <p className="detalhe-projeto__texto detalhe-projeto__texto--espacado">
                {projeto.solution}
              </p>
            </div>
          </section>
        </>
      )}

      {/* ARQUITETURA */}
      <section className="detalhe-projeto__arquitetura">
        <p className="detalhe-projeto__identificacao">
          04 / ARCHITECTURE
        </p>

        <h2 className="detalhe-projeto__titulo-secao">
          Technical Structure
        </h2>

        <div className="detalhe-projeto__modulos">
          {projeto.architecture.map((modulo, indice) => (
            <div
              key={`${modulo.name}-${indice}`}
              className="detalhe-projeto__modulo"
            >
              <span className="detalhe-projeto__identificacao">
                MODULE / {String(indice + 1).padStart(2, "0")}
              </span>

              <h3 className="detalhe-projeto__modulo-titulo">
                {modulo.name}
              </h3>

              <p className="detalhe-projeto__texto">
                {modulo.responsibility}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TECNOLOGIAS E ESTADO ATUAL */}
      <section className="detalhe-projeto__secao-final">

        {/* TECNOLOGIAS */}
        <div>
          <p className="detalhe-projeto__identificacao">
            05 / TECHNOLOGY
          </p>

          <h2 className="detalhe-projeto__titulo-secao">
            Technology Stack
          </h2>

          <div className="detalhe-projeto__tecnologias">
            {projeto.technologies.map((tecnologia, indice) => (
              <span
                key={`${tecnologia}-${indice}`}
                className="detalhe-projeto__tecnologia"
              >
                {tecnologia}
              </span>
            ))}
          </div>
        </div>

        {/* ESTADO ATUAL */}
        <div>
          <p className="detalhe-projeto__identificacao">
            06 / CURRENT STATE
          </p>

          <h2 className="detalhe-projeto__titulo-secao">
            Development
          </h2>

          <p className="detalhe-projeto__texto detalhe-projeto__texto--espacado">
            {projeto.currentState}
          </p>

          {projeto.links && projeto.links.length > 0 && (
            <div className="detalhe-projeto__links">
              {projeto.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="detalhe-projeto__link-externo"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>

      </section>

    </article>
  );
}
