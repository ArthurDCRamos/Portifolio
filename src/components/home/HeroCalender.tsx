"use client";

import { useEffect, useState } from "react";
import { fetchGithubContributions, type ContributionDay } from "@/lib/github";

const LEVEL_STYLE: Record<ContributionDay["level"], string> = {
  0: "bg-obsidian/80 border-machine-grey/15",
  1: "bg-industrial-amber/25 border-industrial-amber/30",
  2: "bg-industrial-amber/50 border-industrial-amber/55",
  3: "bg-industrial-amber/75 border-industrial-amber/80",
  4: "bg-industrial-amber border-amber-light shadow-[0_0_6px_rgba(217,154,66,0.45)]",
};

export function HeroCalendar({ username = "ArthurDCRamos" }: { username?: string }) {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    fetchGithubContributions(username)
      .then((data) => {
        if (!alive) return;
        setDays(data.days);
        setTotal(data.total);
      })
      .catch(() => {
        if (!alive) return;
        setDays([]);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [username]);

  return (
    <div className="border border-industrial-amber/35 bg-obsidian/70 p-2.5">
      <div className="mb-2 flex items-center justify-between font-mono text-[9px] tracking-wider text-warm-ash/60">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 bg-industrial-amber" />
          GIT.CAL // {username.toUpperCase()}
        </span>
        <span className="text-industrial-amber">
          {loading ? "SYNC..." : `${total} / 1Y`}
        </span>
      </div>

      <div className="flex justify-end overflow-hidden pb-1">
        {loading ? (
          <div className="grid w-max grid-flow-col grid-rows-7 gap-[2px]">
            {Array.from({ length: 140 }).map((_, i) => (
              <span
                key={i}
                className="h-2 w-2 animate-pulse border border-machine-grey/15 bg-obsidian/80"
              />
            ))}
          </div>
        ) : (
          <div className="grid w-max grid-flow-col grid-rows-7 gap-[2px]">
            {days.map((d) => (
              <span
                key={d.date}
                title={`${d.date}: ${d.count} contribuições`}
                className={`h-2 w-2 border ${LEVEL_STYLE[d.level]}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}