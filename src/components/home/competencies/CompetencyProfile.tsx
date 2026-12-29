
import type {
  CompetencyAxis,
  CompetencyProfile as CompetencyProfileData,
} from "@/data/about/types";

import CompetencyRadar from "./CompetencyRadar";

interface CompetencyProfileProps {
  profile: CompetencyProfileData;
  axes: CompetencyAxis[];
}

const CATEGORY_LABELS = {
  language: "PROGRAMMING LANGUAGE",
  web: "WEB TECHNOLOGY",
  platform: "PLATFORM / ECOSYSTEM",
};

export default function CompetencyProfile({
  profile,
  axes,
}: CompetencyProfileProps) {
  const categoryLabel = CATEGORY_LABELS[profile.category];

  return (
    <div className="flex min-h-0 flex-col gap-5">

      {/* PROFILE IDENTITY */}
      <div className="flex flex-col gap-2">

        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[9px] tracking-[0.18em] text-industrial-amber">
            {profile.reference}
          </span>

          <span className="font-mono text-[8px] tracking-widest text-machine-grey">
            {categoryLabel}
          </span>
        </div>

        <h4 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-industrial-amber">
          {profile.name}
        </h4>

        <p className="font-mono text-[9px] tracking-wider text-warm-ash/55">
          {profile.summary}
        </p>
      </div>

      {/* RADAR SECTION */}
      <div className="border-y border-industrial-amber/20 py-3">

        <div className="mb-1 flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-widest text-warm-ash/65">
            CAPABILITY MATRIX
          </span>

          <span className="font-mono text-[8px] tracking-widest text-industrial-amber/65">
            08 AXIS / 05 LEVELS
          </span>
        </div>

        <CompetencyRadar
          axes={axes}
          ratings={profile.ratings}
          maxValue={5}
          className="max-w-[420px]"
        />

        <div className="flex items-center justify-center gap-2 font-mono text-[8px] tracking-widest text-machine-grey/70">
          <span className="h-1.5 w-1.5 bg-industrial-amber/60" />
          PROFILE / ASSESSMENT PENDING
        </div>
      </div>

      {/* PROFILE DESCRIPTION */}
      <div className="flex flex-col gap-2">

        <span className="font-mono text-[9px] tracking-widest text-industrial-amber/75">
          TECHNICAL OVERVIEW
        </span>

        <p className="font-sans text-xs leading-6 text-warm-ash/70">
          {profile.description}
        </p>
      </div>

      {/* ASSOCIATED TOOLS */}
      {profile.tools.length > 0 && (
        <div className="flex flex-col gap-3">

          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] tracking-widest text-industrial-amber/75">
              ASSOCIATED TECHNOLOGIES
            </span>

            <span className="font-mono text-[8px] text-machine-grey">
              {String(profile.tools.length).padStart(2, "0")} ITEMS
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {profile.tools.map((tool) => (
              <span
                key={tool}
                className="
                  border border-industrial-amber/25
                  bg-industrial-amber/[0.04]
                  px-2 py-1
                  font-mono text-[9px]
                  tracking-wider
                  text-warm-ash/70
                  transition-colors
                  hover:border-industrial-amber/60
                  hover:text-industrial-amber
                "
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
