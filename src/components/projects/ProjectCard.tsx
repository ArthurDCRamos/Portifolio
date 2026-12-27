
import Link from "next/link";

import type { Project } from "@/types/project";

import ProjectArtwork from "./ProjectArtwork";
import {
  statusLabels,
  statusStyles,
} from "./project-utils";

interface ProjectCardProps {
  project: Project;
  variant?: "grid" | "carousel";
}

export default function ProjectCard({
  project,
  variant = "grid",
}: ProjectCardProps) {
  const cardWidth =
    variant === "carousel"
      ? "w-[min(82vw,400px)] shrink-0 snap-start"
      : "w-full";

  const statusKey =
    project.status in statusLabels ? project.status : "completed";

  return (
    <article
      className={`
        group
        relative
        ${cardWidth}
        min-w-0
        border border-industrial-amber/30
        bg-obsidian/40
        transition-colors duration-500
        hover:border-industrial-amber
      `}
    >
      {/* CORNER DETAILS */}
      <span aria-hidden="true" className="pointer-events-none absolute -left-[2px] -top-[2px] z-10 h-2 w-2 border-l-2 border-t-2 border-amber-light" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-[2px] -top-[2px] z-10 h-2 w-2 border-r-2 border-t-2 border-amber-light" />
      <span aria-hidden="true" className="pointer-events-none absolute -left-[2px] -bottom-[2px] z-10 h-2 w-2 border-b-2 border-l-2 border-amber-light" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-[2px] -bottom-[2px] z-10 h-2 w-2 border-b-2 border-r-2 border-amber-light" />

      <Link
        href={`/projects/${project.slug}/`}
        className="
          group
          block
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-industrial-amber
          focus-visible:ring-offset-2
          focus-visible:ring-offset-obsidian
        "
      >
              {/* PROJECT IDENTIFICATION */}
        <div className="
          flex items-stretch justify-between
          border-b border-industrial-amber/40
        ">
          <span className="
            -ml-px -mt-px
            inline-flex items-center
            bg-industrial-amber
            px-6 py-2
            font-mono text-[9px]
            leading-none tracking-widest
            text-obsidian
          ">
            PROJECT / RECORD
          </span>

          <span className={`
            -mr-px -mt-px
            inline-flex items-center
            border-l border-industrial-amber/40
            !rounded-none
            px-3 py-2
            font-mono text-[9px]
            leading-none
            ${statusStyles[statusKey]}
          `}>
            {statusLabels[statusKey]}
          </span>
        </div>

        {/* PROJECT ARTWORK - ALWAYS VISIBLE */}
        <ProjectArtwork
          project={project}
          className="
            !border-x-0
            !border-t-0
            !border-b-0
            transition-all duration-500
            group-hover:brightness-125
          "
        />

        {/* PROJECT TITLE - ALWAYS VISIBLE */}
        <div className="px-4 py-4 md:px-5">
          <h3 className="
            font-display
            text-2xl font-medium
            tracking-tight
            text-warm-ash
            transition-colors duration-300
            group-hover:text-industrial-amber
          ">
            {project.title}
          </h3>
        </div>

        {/* EXPANDABLE CONTENT */}
        <div className="
          grid grid-rows-[0fr]
          opacity-0
          transition-[grid-template-rows,opacity]
          duration-500 ease-in-out
          group-hover:grid-rows-[1fr]
          group-hover:opacity-100
          group-focus-within:grid-rows-[1fr]
          group-focus-within:opacity-100
        ">
          <div className="min-h-0 overflow-hidden">

            {/* DESCRIPTION */}
            <div className="px-4 md:px-5">
              <p className="
                border-t border-machine-grey/20
                pt-4
                font-sans text-sm leading-7
                text-warm-ash/55
              ">
                {project.summary || "Sem descrição informada no repositório."}
              </p>
            </div>

            {/* TECHNOLOGIES */}
            <div className="mx-4 mt-5 border-t border-machine-grey/20 pt-4 md:mx-5">

              <span className="mb-3 block terminal-label">
                TECHNOLOGIES / STACK
              </span>

              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((technology) => (
                  <span
                    key={technology}
                    className="
                      border border-machine-grey/25
                      px-2 py-1
                      font-mono text-[9px]
                      text-warm-ash/55
                      transition-colors
                      group-hover:border-industrial-amber/30
                    "
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* PROJECT ACTION */}
            <div className="
              mt-5
              flex items-center justify-between
              border-t border-industrial-amber/35
              px-4 py-4 md:px-5
              font-mono text-[9px]
              tracking-[0.16em]
              text-industrial-amber
              transition-colors
              group-hover:bg-industrial-amber/5
            ">
              <span>EXPLORE PROJECT</span>

              <span className="
                text-sm
                transition-transform duration-300
                group-hover:translate-x-1
              ">
                ↗
              </span>
            </div>

          </div>
        </div>
      </Link>
    </article>
  );
}
