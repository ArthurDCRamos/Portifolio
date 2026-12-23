
import Link from "next/link";

import { projects } from "@/data/projects";
import ProjectCarousel from "@/components/projects/ProjectCarousel";

export default function FeaturedProjects() {
  const featured = projects.filter(
    (project) => project.featured
  );

  return (
    <section
      className="
        relative isolate
        min-h-[100svh]
        w-full
        border-t border-industrial-amber/20
      "
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 75% 42% at 50% 0%, rgba(217, 154, 66, 0.08), transparent 65%), radial-gradient(circle at 50% 55%, rgba(31, 31, 31, 0.25), rgba(10, 10, 10, 0.96) 78%)",
        }}
      />
      <div
        className="
          portfolio-grid
          min-h-[100svh]
          grid-cols-4
          md:grid-cols-8
          lg:grid-cols-12
          grid-rows-[auto_auto]
          lg:grid-rows-[auto_auto_auto]
          gap-y-8
          py-8 md:py-10 lg:py-12
        "
      >
        {/* SECTION HEADER */}
        <div
          className="
            col-span-4
            md:col-span-5
            lg:col-span-8
            row-start-1
            flex flex-col justify-end
          "
        >
          <p
            className="
              font-mono text-[10px]
              tracking-[0.2em]
              text-industrial-amber
            "
          >
            0002 / SELECTED WORK
          </p>

          <h2
            className="
              mt-4
              font-display
              text-4xl font-medium
              leading-[1.08]
              tracking-[-0.055em]
              text-warm-ash
              sm:text-5xl
              lg:text-6xl
            "
          >
         Projects
          </h2>

          <p
            className="
              mt-4 max-w-md
              font-sans
              text-sm leading-7
              text-warm-ash/45
            "
          >
            &gt; A selection of projects exploring software, engineering, visual communication and
            computational experiences.
          </p>
        </div>

        {/* VIEW ALL */}
        <div
          className="
            col-span-4
            md:col-span-3
            lg:col-span-4
            row-start-1
            flex items-end
            justify-start md:justify-end
          "
        >
          <Link
            href="/projects/"
            className="
              border-b border-industrial-amber/40
              pb-2
              font-mono text-[10px]
              tracking-widest
              text-warm-ash/55
              transition-colors
              hover:border-industrial-amber
              hover:text-industrial-amber
            "
          >
            VIEW ALL PROJECTS ↗
          </Link>
        </div>

        {/* PROJECT CAROUSEL */}
        <div
          className="
            col-span-4
            md:col-span-8
            lg:col-span-12
            row-start-2
            w-full
            flex flex-col justify-center
          "
        >
          <ProjectCarousel projects={featured} />
        </div>

        {/* SECTION INDEX */}
        <div
          className="
            hidden
            lg:flex
            col-span-12
            lg:row-start-3
            pointer-events-none
            items-center
            justify-between
            border-t border-machine-grey/20
            pt-3
          "
        >
          <span className="terminal-meta">
            ARCHIVE / SELECTED PROJECTS
          </span>

          <span className="terminal-meta text-industrial-amber/60">
            INDEX 02
          </span>
        </div>
      </div>
    </section>
  );
}
