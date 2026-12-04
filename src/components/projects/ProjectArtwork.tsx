
import Image from "next/image";
import type { Project } from "@/types/project";

interface ProjectArtworkProps {
  project: Project;
  className?: string;
}

const themes = {
  amber: {
    background:
      "radial-gradient(circle at 55% 45%, #45301A 0%, #17120D 48%, #08090B 100%)",
    accent: "#D99A42",
  },

  steel: {
    background:
      "radial-gradient(circle at 55% 45%, #293744 0%, #111820 48%, #08090B 100%)",
    accent: "#A9C0D5",
  },

  copper: {
    background:
      "radial-gradient(circle at 55% 45%, #49271D 0%, #1C120F 48%, #08090B 100%)",
    accent: "#CA8058",
  },
};

export default function ProjectArtwork({
  project,
  className = "",
}: ProjectArtworkProps) {
  const theme = themes[project.visual];

  return (
    <div
      className={`relative isolate aspect-[16/10] overflow-hidden rounded-xl ${className}`}
      style={{ background: theme.background }}
    >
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
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          <div
            className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-50"
            style={{ borderColor: theme.accent }}
          />

          <div
            className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rotate-45 border opacity-40"
            style={{ borderColor: theme.accent }}
          />

          <div
            className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-30"
            style={{ borderColor: theme.accent }}
          />

          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl font-light tracking-tighter opacity-80"
            style={{ color: theme.accent }}
          >
            {project.title.charAt(0)}
          </span>
        </>
      )}

      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
        <span
          className="font-mono text-[9px] tracking-[0.22em]"
          style={{ color: theme.accent }}
        >
          {project.category.toUpperCase()}
        </span>

        <span className="font-mono text-[9px] text-white/40">
          {project.year}
        </span>
      </div>
    </div>
  );
}
