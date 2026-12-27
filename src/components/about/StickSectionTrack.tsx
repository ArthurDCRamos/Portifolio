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
      className={`relative w-full ${trackMinHeightClass}`}
      style={{ zIndex }}
    >
      {/* Barra fixa só do título */}
      <div
        className="sticky flex w-full max-w-full items-center justify-between gap-3 border border-industrial-amber/40 bg-obsidian px-4"
        style={{
          height: `${HEADER_HEIGHT}px`,
          top: `calc(var(--nav-height, 70px) + ${GAP_BELOW_NAV}px)`,
          zIndex: zIndex + 5,
        }}
      >
        <span className="truncate font-mono text-[10px] tracking-widest text-industrial-amber">
          {sectionLabel}
        </span>
        <span className="shrink-0 font-mono text-[9px] tracking-wider text-machine-grey">
          {layerCountLabel}
        </span>
      </div>

      {/* Pista onde os filhos (ex.: cards sticky) empilham */}
      <div className="relative mt-4 w-full">{children}</div>
    </section>
  );
}