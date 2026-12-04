
import type { Metadata } from "next";

import SiteLayout from "@/components/interface/SiteLayout";
import ProjectGrid from "@/components/projects/ProjectGrid";

import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Arthur D. Ramos",
  description: "Projetos de desenvolvimento, engenharia e design.",
};

export default function ProjectsPage() {
  return (
    <SiteLayout activePage="projects">
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">

        <p className="font-mono text-[10px] tracking-[0.2em] text-[#D99A42]">
          PROJECT ARCHIVE / 001
        </p>

        <h1 className="mt-6 text-5xl tracking-tight sm:text-7xl">
          Selected
          <br />
          <span className="text-[#D99A42]">Projects.</span>
        </h1>

        <p className="mt-7 max-w-xl text-sm leading-8 text-white/50">
          Uma seleção de trabalhos em desenvolvimento de software,
          engenharia de sistemas e design visual.
        </p>

        <div className="mt-16 flex items-center justify-between border-b border-white/10 pb-5">
          <span className="font-mono text-xs tracking-widest">
            PROJECT INDEX
          </span>

          <span className="font-mono text-[10px] text-white/40">
            {projects.length} PROJECTS
          </span>
        </div>

        <div className="mt-10">
          <ProjectGrid projects={projects} />
        </div>

      </section>
    </SiteLayout>
  );
}
