import { Suspense } from "react";
import type { Metadata } from "next";

import SiteLayout from "@/components/interface/SiteLayout";
import ProjectPageContent from "./ProjectPageContent";

import { projects as fallbackProjects } from "@/data/projects";
import { fetchGitHubRepos } from "@/lib/github";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const GITHUB_USERNAME = "ArthurDCRamos";

export async function generateStaticParams() {
  const projects = await fetchGitHubRepos({
    username: GITHUB_USERNAME,
    includeReadme: false,
    fallbackProjects,
  });

  const source = projects.length > 0 ? projects : fallbackProjects;

  return source
    .filter((project) => Boolean(project.slug))
    .map ((project) => ({
      slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const projects = await fetchGitHubRepos({
    username: GITHUB_USERNAME,
    includeReadme: false,
    fallbackProjects,
  });

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Arthur D. Ramos`,
    description: project.summary,
  };
}

/* =========================================
   PROJECT LOADING INTERFACE
========================================= */

function ProjectLoading() {
  return (
    <section className="w-full py-8 md:py-12 lg:py-16">

      <div className="
        portfolio-grid
        grid-cols-4
        md:grid-cols-8
        lg:grid-cols-12
      ">

        <div className="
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
              font-mono
              text-[9px]
              leading-none
              tracking-widest
              text-obsidian
            ">
              PROJECT INITIALIZATION / 001
            </span>

            <span className="
              shrink-0
              px-3 pt-2
              terminal-meta
            ">
              PRJ / LOAD
            </span>

          </div>

          {/* LOADING CONTENT */}
          <div className="terminal-cell">

            <div className="
              h-3 w-32
              animate-pulse
              bg-graphite
            "/>

            <div className="
              mt-6 h-12
              max-w-md w-full
              animate-pulse
              bg-graphite
            "/>

            <div className="
              mt-4 h-3
              max-w-xl w-full
              animate-pulse
              bg-graphite
            "/>

            {/* ARTWORK PLACEHOLDER */}
            <div className="
              relative
              mt-12
              aspect-[16/8]
              w-full
              border border-machine-grey/20
              bg-graphite/50
              animate-pulse
            ">

              <div className="
                absolute inset-0
                flex flex-col
                items-center justify-center
                gap-3
              ">

                <span className="
                  font-display
                  text-4xl
                  text-industrial-amber/40
                ">
                  ∩
                </span>

                <span className="terminal-meta">
                  INITIALIZING PROJECT ARTWORK
                </span>

              </div>

              <div className="
                absolute bottom-0 left-0 right-0
                border-t border-machine-grey/20
                px-4 py-3
              ">

                <span className="terminal-meta">
                  ASSET / PENDING
                </span>

              </div>

            </div>

          </div>

          {/* LOADING FOOTER */}
          <div className="
            flex items-center justify-between
            gap-4
            border-t border-industrial-amber/30
            px-4 py-3
          ">

            <span className="terminal-meta">
              PROJECT ARCHIVE
            </span>

            <span className="terminal-status text-signal-green">
              <span className="
                h-1.5 w-1.5
                animate-pulse
                bg-signal-green
              "/>
              CORE / INITIALIZING
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}

/* =========================================
   PROJECT PAGE
========================================= */

export default function ProjectPage({
  params,
}: ProjectPageProps) {
  return (
    <SiteLayout activePage="projects">

      <Suspense fallback={<ProjectLoading />}>
        <ProjectPageContent params={params} />
      </Suspense>

    </SiteLayout>
  );
}