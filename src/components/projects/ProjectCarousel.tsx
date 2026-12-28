"use client";

import { useRef, useState } from "react";

import type { Project } from "@/types/project";

import ProjectCard from "./ProjectCard";

interface ProjectCarouselProps {
  projects: Project[];
}

export default function ProjectCarousel({
  projects,
}: ProjectCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const projectCount = String(projects.length).padStart(2, "0");

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || projects.length <= 1) return;

    const firstChild = el.firstElementChild as HTMLElement | null;
    const step = firstChild ? firstChild.clientWidth + 24 : el.clientWidth;
    if (step <= 0) return;

    const nextIndex = Math.min(
      projects.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step))
    );
    setActiveIndex(nextIndex);
  };

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;

    const firstChild = el.firstElementChild as HTMLElement | null;
    const step = firstChild ? firstChild.clientWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="
        relative w-full max-w-full min-w-0
        overflow-hidden
        border border-machine-grey/25
        bg-obsidian/45
      "
      aria-label="Featured projects"
    >
      {/* TOP LABEL */}
      <div className="flex min-h-8 items-start justify-between gap-3">
        <span
          className="
            -ml-px -mt-px
            inline-flex w-fit shrink
            bg-industrial-amber
            px-6 py-3
            font-mono text-[9px] font-semibold
            leading-none tracking-widest
            text-obsidian
          "
        >
          PROJECT STREAM / 01
        </span>

        <span className="shrink-0 px-3 pt-2 terminal-meta">
          ENTRIES: {projectCount}
        </span>
      </div>

      {/* PROJECT TRACK */}
      {projects.length === 0 ? (
        <div className="border-t border-machine-grey/30 px-4 py-10 md:px-6 font-mono text-[10px] tracking-widest text-warm-ash/50">
          NO ARCHIVE ENTRIES AVAILABLE.
        </div>
      ) : (
        <div
          ref={trackRef}
          onScroll={handleScroll}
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
            <div key={project.id} className="min-w-0 shrink-0 snap-start">
              <ProjectCard project={project} variant="carousel" />
            </div>
          ))}
        </div>
      )}

      {/* BOTTOM INFORMATION */}
      <div
        className="
          flex items-center justify-between
          gap-4
          border-t border-machine-grey/30
          px-4 py-3 md:px-6
        "
      >
        <span className="terminal-meta text-warm-ash/60">
          ARCHIVE / SELECTED PROJECTS{" "}
          {projects.length > 0 &&
            `· ${String(activeIndex + 1).padStart(2, "0")}/${projectCount}`}
        </span>

        <div className="flex items-center gap-2 font-mono text-[9px] tracking-widest">
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            disabled={activeIndex === 0}
            className="border border-machine-grey/35 px-2.5 py-1 text-warm-ash/70 transition-colors hover:border-industrial-amber hover:text-industrial-amber disabled:opacity-35 cursor-pointer"
          >
            ← PREV
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            disabled={projects.length <= 1 || activeIndex >= projects.length - 1}
            className="border border-industrial-amber/50 px-2.5 py-1 text-industrial-amber transition-colors hover:bg-industrial-amber hover:text-obsidian disabled:opacity-35 cursor-pointer"
          >
            NEXT →
          </button>
        </div>
      </div>
    </section>
  );
}