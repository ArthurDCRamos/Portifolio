
import type { Project } from "@/types/project";

import ProjectArtwork from "./ProjectArtwork";

interface ProjectDetailProps {
  project: Project;
}

export default function ProjectDetail({
  project,
}: ProjectDetailProps) {
  return (
    <article className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">

      <header className="max-w-3xl">
        <p className="font-mono text-[10px] tracking-[0.2em] text-[#D99A42]">
          PROJECT / {project.category.toUpperCase()}
        </p>

        <h1 className="mt-6 text-5xl tracking-tight sm:text-7xl">
          {project.title}
        </h1>

        <p className="mt-7 text-base leading-8 text-white/55">
          {project.summary}
        </p>
      </header>

      <div className="mt-14">
        <ProjectArtwork
          project={project}
          className="aspect-[16/8] w-full"
        />
      </div>

      <section className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-2">

        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#D99A42]">
            01 / OVERVIEW
          </p>

          <h2 className="mt-5 text-3xl">
            Project Overview
          </h2>
        </div>

        <p className="text-sm leading-8 text-white/55">
          {project.overview}
        </p>

      </section>

      <section className="grid gap-10 border-b border-white/10 py-16 md:grid-cols-2">

        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#D99A42]">
            02 / CHALLENGE
          </p>

          <h2 className="mt-5 text-2xl">The Challenge</h2>

          <p className="mt-5 text-sm leading-8 text-white/55">
            {project.challenge}
          </p>
        </div>

        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#D99A42]">
            03 / SOLUTION
          </p>

          <h2 className="mt-5 text-2xl">The Solution</h2>

          <p className="mt-5 text-sm leading-8 text-white/55">
            {project.solution}
          </p>
        </div>

      </section>

      <section className="border-b border-white/10 py-16">

        <p className="font-mono text-[10px] tracking-widest text-[#D99A42]">
          04 / ARCHITECTURE
        </p>

        <h2 className="mt-5 text-3xl">
          Technical Structure
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-3">

          {project.architecture.map((item, index) => (
            <div
              key={item.name}
              className="border border-white/10 bg-white/[0.02] p-6"
            >
              <span className="font-mono text-[10px] text-[#D99A42]">
                MODULE / {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-6 text-xl">
                {item.name}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/50">
                {item.responsibility}
              </p>
            </div>
          ))}

        </div>

      </section>

      <section className="grid gap-10 py-16 md:grid-cols-2">

        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#D99A42]">
            05 / TECHNOLOGY
          </p>

          <h2 className="mt-5 text-3xl">Technology Stack</h2>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="border border-white/10 px-3 py-2 font-mono text-[10px] text-white/60"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#D99A42]">
            06 / CURRENT STATE
          </p>

          <h2 className="mt-5 text-3xl">Development</h2>

          <p className="mt-7 text-sm leading-8 text-white/50">
            {project.currentState}
          </p>
        </div>

      </section>

    </article>
  );
}
