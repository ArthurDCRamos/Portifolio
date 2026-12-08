
import type { Project } from "@/types/project";

import ProjectCard from "./ProjectCard";

interface ProjectCarouselProps {
  projects: Project[];
}

export default function ProjectCarousel({
  projects,
}: ProjectCarouselProps) {
  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <section
      className="
        relative min-w-0
        overflow-hidden
        border border-machine-grey/25
        bg-obsidian/35
      "
      aria-label="Featured projects"
    >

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
          px-6 py-3
          font-mono
          text-[9px]
          leading-none
          tracking-widest
          text-obsidian
        ">
          PROJECT STREAM / 01
        </span>

        <span className="
          shrink-0
          px-3 pt-2
          terminal-meta
        ">
          ENTRIES: {projectCount}
        </span>

      </div>

      {/* PROJECT TRACK */}
      <div
        className="
          flex min-w-0
          snap-x snap-mandatory
          gap-5 md:gap-7
          overflow-x-auto
          overscroll-x-contain
          scroll-smooth
          border-t border-machine-grey/30
          px-4 py-5 md:px-6 md:py-7
        "
        role="region"
        aria-label="Project carousel"
        tabIndex={0}
      >

        {projects.map((project) => (
          <div
            key={project.id}
            className="
              min-w-0
              shrink-0
              snap-start
            "
          >
            <ProjectCard
              project={project}
              variant="carousel"
            />
          </div>
        ))}

      </div>

      {/* BOTTOM INFORMATION */}
      <div className="
        flex items-center justify-between
        gap-4
        border-t border-industrial-amber/30
        px-4 py-3 md:px-6
      ">

        <span className="terminal-meta">
          ARCHIVE / SELECTED PROJECTS
        </span>

        <span className="
          font-mono text-[9px]
          tracking-widest
          text-industrial-amber/70
        ">
          SCROLL TO EXPLORE →
        </span>

      </div>

    </section>
  );
}
