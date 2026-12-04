
import Link from "next/link";

import { projects } from "@/data/projects";
import ProjectCarousel from "@/components/projects/ProjectCarousel";

export default function FeaturedProjects() {
  const featured = projects.filter(
    (project) => project.featured
  );

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">

      <div className="mb-12 flex items-end justify-between gap-5">

        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#D99A42]">
            02 / SELECTED WORK
          </p>

          <h2 className="mt-5 text-4xl tracking-tight sm:text-5xl">
            Selected Projects.
          </h2>
        </div>

        <Link
          href="/projects/"
          className="shrink-0 font-mono text-[10px] tracking-widest text-white/50 hover:text-[#D99A42]"
        >
          VIEW ALL ↗
        </Link>

      </div>

      <ProjectCarousel projects={featured} />

    </section>
  );
}
