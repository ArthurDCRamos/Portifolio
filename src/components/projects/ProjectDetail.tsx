import type { ReadmeSection } from "@/lib/github";
import type { Project } from "@/types/project";

import ProjectArtwork from "./ProjectArtwork";

type ProjectWithSections = Project & {
  readmeSections?: ReadmeSection[];
};

interface ProjectDetailProps {
  project: ProjectWithSections;
}

export default function ProjectDetail({
  project,
}: ProjectDetailProps) {
  const hasReadmeSections =
    Array.isArray(project.readmeSections) && project.readmeSections.length > 0;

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

      {hasReadmeSections ? (
        <div className="divide-y divide-white/10 border-b border-white/10">
          {project.readmeSections!.map((section) => (
            <section key={section.id} className="py-14">
              <p className="font-mono text-[10px] tracking-widest text-[#D99A42]">
                {section.code} / {section.label}
              </p>

              <h2 className="mt-4 text-3xl text-white">
                {section.title}
              </h2>

              <div
                className="mt-6 space-y-4 text-sm leading-7 text-white/65 [&_a]:text-[#D99A42] [&_a]:underline [&_code]:rounded [&_code]:bg-white/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:text-white [&_h4]:mt-5 [&_h4]:text-base [&_h4]:text-white [&_img]:my-5 [&_img]:max-h-[460px] [&_img]:w-auto [&_img]:max-w-full [&_li]:ml-5 [&_li]:list-disc [&_ol]:ml-5 [&_ol]:list-decimal [&_pre]:overflow-x-auto [&_pre]:border [&_pre]:border-white/10 [&_pre]:bg-white/[0.03] [&_pre]:p-4 [&_ul]:space-y-1.5"
                dangerouslySetInnerHTML={{ __html: section.html }}
              />
            </section>
          ))}
        </div>
      ) : (
        <>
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
        </>
      )}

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
              key={`${item.name}-${index}`}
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
            {project.technologies.map((technology, index) => (
              <span
                key={`${technology}-${index}`}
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

          {project.links && project.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="border border-white/15 px-3 py-2 font-mono text-[10px] text-white/75 transition hover:border-[#D99A42] hover:text-[#D99A42]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>

      </section>

    </article>
  );
}