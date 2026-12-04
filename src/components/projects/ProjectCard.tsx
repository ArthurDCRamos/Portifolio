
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

  return (
    <article className={cardWidth}>
      <Link
        href={`/projects/${project.slug}/`}
        className="group block"
      >
        <ProjectArtwork
          project={project}
          className="transition-all duration-500 group-hover:brightness-125"
        />

        <div className="mt-5 flex items-center justify-between gap-2">
          <span className="text-xs text-white/40">
            {project.category}
          </span>

          <span
            className={`rounded-full border px-2 py-1 font-mono text-[9px] ${statusStyles[project.status]}`}
          >
            {statusLabels[project.status]}
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-medium transition-colors group-hover:text-[#D99A42]">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-white/50">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((technology) => (
            <span
              key={technology}
              className="border border-white/10 px-2 py-1 font-mono text-[9px] text-white/50"
            >
              {technology}
            </span>
          ))}
        </div>

        <p className="mt-6 font-mono text-[10px] tracking-widest text-[#D99A42]">
          EXPLORE PROJECT →
        </p>
      </Link>
    </article>
  );
}
