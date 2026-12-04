import type { Project } from "@/types/project";

import ProjectCard from "./ProjectCard";

interface ProjectCarouselProps {
  projects: Project[];
}

export default function ProjectCarousel({
  projects,
}: ProjectCarouselProps) {
  return (
    <div className="flex snap-x snap-mandatory gap-7 overflow-x-auto pb-8">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          variant="carousel"
        />
      ))}
    </div>
  );
}
