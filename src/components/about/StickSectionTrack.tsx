
import type { ReactNode } from "react";

interface StickySectionTrackProps {
  sectionLabel: string;
  layerCountLabel: string;
  zIndex?: number;
  trackMinHeightClass?: string;
  children: ReactNode;
}

const GAP_BELOW_NAV = 16;
const HEADER_HEIGHT = 36;

export default function StickySectionTrack({
  sectionLabel,
  layerCountLabel,
  zIndex = 20,
  trackMinHeightClass = "min-h-[140dvh]",
  children,
}: StickySectionTrackProps) {
  return (
    <section
      aria-label={sectionLabel}
      className={`relative w-full ${trackMinHeightClass}`}
      style={{ zIndex }}
    >
      {/* Barra sticky: identificação da seção */}
      <header
        className="sticky flex w-full items-center justify-between gap-3 border border-industrial-amber/40 bg-obsidian px-4"
        style={{
          height: `${HEADER_HEIGHT}px`,
          top: `calc(var(--nav-height, 70px) + ${GAP_BELOW_NAV}px)`,
          zIndex: zIndex + 5,
        }}
      >
        <h2 className="min-w-0 truncate font-mono text-[10px] tracking-widest text-industrial-amber">
          {sectionLabel}
        </h2>

        <span className="shrink-0 font-mono text-[9px] tracking-wider text-machine-grey">
          {layerCountLabel}
        </span>
      </header>

      {/* Pista de empilhamento dos elementos sticky */}
      <div className="relative mt-4 w-full">
        {children}
      </div>
    </section>
  );
}
