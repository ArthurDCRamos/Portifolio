import Image from "next/image";
import type { Project } from "@/types/project";

interface ProjectArtworkProps {
  project: Project;
  className?: string;
}

const themes = {
  amber: {
    background: `
      radial-gradient(
        circle at 55% 45%,
        color-mix(in srgb, var(--color-industrial-amber) 30%, var(--color-graphite)) 0%,
        var(--color-graphite) 48%,
        var(--color-obsidian) 100%
      )
    `,
    accent: "var(--color-industrial-amber)",
  },

  steel: {
    background: `
      radial-gradient(
        circle at 55% 45%,
        color-mix(in srgb, var(--color-signal-blue) 28%, var(--color-graphite)) 0%,
        var(--color-graphite) 48%,
        var(--color-obsidian) 100%
      )
    `,
    accent: "var(--color-signal-blue)",
  },

  copper: {
    background: `
      radial-gradient(
        circle at 55% 45%,
        color-mix(in srgb, var(--color-oxidized-copper) 35%, var(--color-graphite)) 0%,
        color-mix(in srgb, var(--color-dark-red, #702D2A) 25%, var(--color-graphite)) 48%,
        var(--color-obsidian) 100%
      )
    `,
    accent: "var(--color-oxidized-copper)",
  },
} satisfies Record<
  Project["visual"],
  { background: string; accent: string }
>;

export default function ProjectArtwork({
  project,
  className = "",
}: ProjectArtworkProps) {
  const theme = themes[project.visual] ?? themes.amber;
  const initial = project.title?.trim().charAt(0).toUpperCase() || "#";
  const categoryLabel = (project.category || "REPOSITORY").toUpperCase();

  return (
    <div
      className={`
        relative isolate
        aspect-[16/10]
        min-w-0
        overflow-hidden
        border border-machine-grey/25
        bg-graphite
        ${className}
      `}
    >

      {/* PROJECT COVER */}
      {project.cover ? (
        <Image
          src={project.cover}
          alt={`Imagem do projeto ${project.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="
            relative flex h-full w-full items-center justify-center
            bg-obsidian
          "
        >
          <svg
            viewBox="0 0 100 100"
            className="
              h-11 w-11
              stroke-industrial-amber/30
              transition-colors duration-300
              group-hover:stroke-industrial-amber/65
            "
            fill="none"
          >
            <line x1="16" y1="16" x2="84" y2="84" strokeWidth="1.25" />
            <line x1="84" y1="16" x2="16" y2="84" strokeWidth="1.25" />
          </svg>
        </div>
      )}

      {/* PROJECT METADATA */}
      <div className="
        absolute bottom-0 left-0 right-0
        flex items-center justify-between
        gap-3
        border-t border-machine-grey/30
        bg-obsidian/80
        px-4 py-3
        backdrop-blur-sm
      ">

        <span
          className="
            font-mono text-[9px]
            tracking-[0.18em]
          "
          style={{ color: theme.accent }}
        >
          {categoryLabel}
        </span>

        <span className="
          font-mono text-[9px]
          tracking-wider
          text-warm-ash/55
        ">
          {project.year}
        </span>

      </div>

    </div>
  );
}