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
      style={{ background: theme.background }}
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
        <>
          {/* TECHNICAL GRID */}
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: `
                linear-gradient(
                  color-mix(in srgb, var(--color-warm-ash) 18%, transparent) 1px,
                  transparent 1px
                ),
                linear-gradient(
                  90deg,
                  color-mix(in srgb, var(--color-warm-ash) 18%, transparent) 1px,
                  transparent 1px
                )
              `,
              backgroundSize: "32px 32px",
            }}
          />

          {/* GEOMETRIC STRUCTURES */}
          <div
            className="
              absolute left-1/2 top-1/2
              h-44 w-44
              -translate-x-1/2 -translate-y-1/2
              rounded-full border
              opacity-50
            "
            style={{ borderColor: theme.accent }}
          />

          <div
            className="
              absolute left-1/2 top-1/2
              h-32 w-32
              -translate-x-1/2 -translate-y-1/2
              rotate-45 border
              opacity-40
            "
            style={{ borderColor: theme.accent }}
          />

          <div
            className="
              absolute left-1/2 top-1/2
              h-24 w-24
              -translate-x-1/2 -translate-y-1/2
              rounded-full border
              opacity-30
            "
            style={{ borderColor: theme.accent }}
          />

          {/* PROJECT INITIAL */}
          <span
            className="
              absolute left-1/2 top-1/2
              -translate-x-1/2 -translate-y-1/2
              font-display
              text-8xl font-light
              tracking-tighter
              opacity-80
            "
            style={{ color: theme.accent }}
          >
            {initial}
          </span>
        </>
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