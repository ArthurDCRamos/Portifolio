import type { Project } from "@/types/project";
import ProjectCard from "./ProjectCard";

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({
  projects,
}: ProjectGridProps) {
  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <section
      className="terminal-frame w-full overflow-hidden"
      aria-label="Project archive"
    >

      {/* ARCHIVE HEADER */}
      <div className="
        terminal-cell
        terminal-divider-x
        flex items-center justify-between
        gap-4
      ">

        <span className="terminal-label">
          PROJECT ARCHIVE / 01
        </span>

        <span className="terminal-meta">
          ENTRIES: {projectCount}
        </span>

      </div>

      {/* PROJECT GRID */}
      <div className="
        portfolio-grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
        gap-4
        lg:gap-6
        py-4
      ">

        {projects.map((project, index) => (
          <div
            key={project.id}
            className="
              min-w-0
              border-t border-machine-grey/20
              pt-3
            "
          >

            {/* PROJECT IDENTIFIER */}
            <div className="
              mb-2
              flex items-center justify-between
            ">

              <span className="terminal-label">
                RECORD / {String(index + 1).padStart(3, "0")}
              </span>

              <span className="terminal-meta">
                {project.year}
              </span>

            </div>

            {/* EXISTING PROJECT CARD */}
            <ProjectCard
              project={project}
              variant="grid"
            />

          </div>
        ))}

      </div>

      {/* ARCHIVE FOOTER */}
      <div className="
        terminal-cell
        border-t border-machine-grey/25
        flex items-center justify-between
        gap-4
      ">

        <span className="terminal-meta">
          ARCHIVE / PROJECT COLLECTION
        </span>

        <span className="terminal-label">
          TOTAL RECORDS: {projectCount}
        </span>

      </div>

    </section>
  );
}