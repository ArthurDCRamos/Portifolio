
import type { Metadata } from "next";

import LayoutDoSite from "@/components/interface/LayoutDoSite";
import GradeProjetos from "@/components/projects/ProjectGrid";

import {
  projects as projetosLocais,
} from "@/data/projects";

import {
  fetchGitHubRepos as buscarRepositoriosGithub,
} from "@/lib/github";

export const metadata: Metadata = {
  title: "Projects | Arthur DC Ramos",
  description: "Projetos de desenvolvimento, engenharia e design.",
};

export default async function PaginaProjetos() {
  const projetos = await buscarRepositoriosGithub({
    username: "ArthurDCRamos",
    includeReadme: false,
    fallbackProjects: projetosLocais,
  });

  return (
    <LayoutDoSite paginaAtiva="projects">

      <section className="w-full py-8 md:py-12 lg:py-8">

        {/* GRADE DE PROJETOS */}

        <div
          className="
            portfolio-grid
            grid-cols-4
            md:grid-cols-8
            lg:grid-cols-12
            gap-y-8
          "
        >
          <div className="col-span-4 md:col-span-8 lg:col-span-12 min-w-0">
            <GradeProjetos projetos={projetos} />
          </div>
        </div>

      </section>

    </LayoutDoSite>
  );
}
