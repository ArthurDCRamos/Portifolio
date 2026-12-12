import type { Metadata } from "next";

import SiteLayout from "@/components/interface/SiteLayout";
import ProjectGrid from "@/components/projects/ProjectGrid";

import { projects as localProjects } from "@/data/projects";
import { fetchGitHubRepos } from "@/lib/github";

export const metadata: Metadata = {
  title: "Projects | Arthur DC Ramos",
  description: "Projetos de desenvolvimento, engenharia e design.",
};

export default async function ProjectsPage() {
  const projects = await fetchGitHubRepos({
    username: "ArthurDCRamos",
    includeReadme: false,
    fallbackProjects: localProjects,
  });

  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <SiteLayout activePage="projects">

      <section className="w-full py-8 md:py-12 lg:py-16">

        {/* PAGE GRID */}
        <div className="
          portfolio-grid
          grid-cols-4
          md:grid-cols-8
          lg:grid-cols-12
          gap-y-8
        ">

          {/* PAGE HEADER / TERMINAL */}
          <header className="
            col-span-4
            md:col-span-8
            lg:col-span-12
            relative
            overflow-hidden
            border border-industrial-amber/80
            bg-obsidian/35
          ">

            {/* TOP LABEL */}
            <div className="
              flex min-h-8
              items-start justify-between
              gap-3
            ">

              <span className="
                -ml-px -mt-px
                inline-flex w-fit
                shrink
                bg-industrial-amber
                px-3 py-2
                font-mono text-[9px]
                leading-none
                tracking-widest
                text-obsidian
              ">
                PROJECT ARCHIVE / 001
              </span>

              <span className="
                shrink-0
                px-3 pt-2
                terminal-meta
              ">
                DIRECTORY / PRJ.001
              </span>

            </div>

            {/* HEADER CONTENT */}
            <div className="
              grid grid-cols-4
              md:grid-cols-8
              lg:grid-cols-12
            ">

              {/* TITLE / DESCRIPTION */}
              <div className="
                col-span-4
                md:col-span-5
                lg:col-span-8
                terminal-cell
                flex flex-col justify-center
                border-b md:border-b-0
                md:border-r border-industrial-amber/35
              ">

                <span className="terminal-label">
                  SELECTED WORKS / INDEX
                </span>

                <h1 className="
                  mt-6
                  font-display
                  text-5xl font-medium
                  leading-[0.98]
                  tracking-[-0.055em]
                  text-warm-ash
                  sm:text-6xl
                  lg:text-7xl
                ">
                  Selected

                  <br />

                  <span className="text-industrial-amber">
                    Projects.
                  </span>
                </h1>

                <p className="
                  mt-6
                  max-w-lg
                  font-sans
                  text-sm leading-7
                  text-warm-ash/55
                ">
                  Uma seleção de trabalhos em desenvolvimento
                  de software, engenharia de sistemas e design visual.
                </p>

              </div>

              {/* ARCHIVE INFORMATION */}
              <div className="
                col-span-4
                md:col-span-3
                lg:col-span-4
                terminal-cell
                flex flex-col justify-between
                gap-8
              ">

                <span className="terminal-label">
                  ARCHIVE INDEX / 02
                </span>

                <div className="flex flex-col gap-2">

                  <span className="
                    font-display
                    text-7xl font-medium
                    tracking-tighter
                    text-industrial-amber
                    lg:text-8xl
                  ">
                    {projectCount}
                  </span>

                  <span className="terminal-meta">
                    REGISTERED PROJECTS
                  </span>

                </div>

                <div className="
                  border-t border-industrial-amber/30
                  pt-4
                  flex items-center justify-between
                ">

                  <span className="terminal-meta">
                    COLLECTION / ALL
                  </span>

                  <span className="
                    font-mono text-[10px]
                    text-signal-green
                  ">
                    INDEXED
                  </span>

                </div>

              </div>

            </div>

          </header>

          {/* PROJECT ARCHIVE */}
          <div className="
            col-span-4
            md:col-span-8
            lg:col-span-12
            min-w-0
          ">

            <ProjectGrid projects={projects} />

          </div>

        </div>

      </section>

    </SiteLayout>
  );
}