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

      <section className="w-full py-8 md:py-12 lg:py-8">
        <style>{`
          .hero-bloom-title {
            text-shadow:
              0 0 6px rgba(235, 228, 216, 0.35),
              0 0 18px rgba(217, 154, 66, 0.28),
              0 0 38px rgba(217, 154, 66, 0.14);
          }
          .hero-bloom-copy {
            text-shadow:
              0 0 5px rgba(217, 154, 66, 0.22),
              0 0 14px rgba(217, 154, 66, 0.10);
          }
          .hero-bloom-green {
            text-shadow:
              0 0 6px rgba(74, 222, 128, 0.45),
              0 0 16px rgba(74, 222, 128, 0.18);
          }
        `}</style>

        {/* PAGE GRID */}
        <div className="
          portfolio-grid
          grid-cols-4
          md:grid-cols-8
          lg:grid-cols-12
          gap-y-8
        ">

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