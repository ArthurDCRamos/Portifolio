
"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import TerminalWindow from "./TerminalWindow";

export interface NodeItem {
  id: string;
  indexLabel: string;
  reference: string;
  status?: string;
  title: string;
  subtitle?: string;
  description: string;
  tags?: string[];
  footerLeft?: string;
  footerRight?: string;
}

interface StickyLayerStackProps {
  sectionLabel: string;
  items: NodeItem[];
  baseZIndex?: number;
  cardWidthClass?: string;
  stackOriginClass?: string;
  debugColors?: boolean;
}

const GAP_BELOW_NAV = 16;
const HEADER_HEIGHT = 36;
const STEP_X = 16;
const STEP_Y = 16;

export default function StickyLayerStack({
  sectionLabel,
  items,
  baseZIndex = 20,
  cardWidthClass =
    "w-[calc(100%_-_var(--card-offset))] max-w-full md:w-[calc(50%_-_var(--card-offset))] lg:w-[calc(50%_-_var(--card-offset))] lg:max-w-[820px]",
  stackOriginClass = "md:[--sticky-origin-x:50%]",
  debugColors = true,
}: StickyLayerStackProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  // Header fica acima dos cards do próprio grupo.
  const headerZIndex = 1000 + baseZIndex;

  return (
    <>
      {/* NODE VIEW -> VERDE */}
      <div
        className={`sticky flex w-full max-w-full flex-wrap items-center justify-between gap-3 px-4 ${
          debugColors
            ? "border-4 border-[#00e65b] bg-[#062914] shadow-[0_0_0_2px_#00e65b]"
            : "border border-industrial-amber/60 bg-obsidian"
        }`}
        style={{
          height: `${HEADER_HEIGHT}px`,
          top: `calc(var(--nav-height, 70px) + ${GAP_BELOW_NAV}px)`,
          zIndex: headerZIndex,
        }}
      >
        <span
          className={`truncate font-mono text-[10px] tracking-widest ${
            debugColors ? "text-[#00e65b]" : "text-industrial-amber"
          }`}
        >
          {sectionLabel}
        </span>

        <div className="flex items-center gap-2">
          {items.map((item) => {
            const isActive = activeId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`border px-2 py-0.5 font-mono text-[9px] tracking-wider transition-colors ${
                  isActive
                    ? "border-industrial-amber bg-industrial-amber text-obsidian"
                    : "border-industrial-amber/30 text-warm-ash/75 hover:border-industrial-amber"
                }`}
              >
                {item.reference}
              </button>
            );
          })}
        </div>
      </div>

      {/* CARDS -> AZUL */}
      {items.map((item, idx) => {
        const isFocused = activeId === item.id;
        const isLast = idx === items.length - 1;

        const stickyTop = `calc(var(--nav-height, 70px) + ${
          GAP_BELOW_NAV + HEADER_HEIGHT + 16 + idx * STEP_Y
        }px)`;

        return (
          <div
            key={item.id}
            onClick={() => setActiveId(item.id)}
            className={`sticky cursor-pointer transition-shadow duration-200 ${stackOriginClass} ${cardWidthClass} ${
              debugColors
                ? "border-4 border-[#1e88ff] bg-[#071933] shadow-[0_0_0_2px_#1e88ff]"
                : ""
            }`}
            style={{
              top: stickyTop,
              marginLeft: `calc(var(--sticky-origin-x, 0px) + ${idx * STEP_X}px)`,
              "--card-offset": `${idx * STEP_X}px`,
              marginTop: idx === 0 ? "16px" : "22vh",
              marginBottom: isLast ? "45vh" : "0px",
              zIndex: baseZIndex + idx + 1,
            } as CSSProperties}
          >
            {/* EXTERNAL GLASS BLUR */}
            {!debugColors && idx === 0 &&(
              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  z-0
                  backdrop-blur-[48px]
                "
                style={{
                  left: "-25vw",
                  top: "-1vh",
                  right: "-1vw",
                  bottom: "-50vh",

                  WebkitMaskImage: `
                    linear-gradient(
                      to right,
                      transparent 0%,
                      black 18%,
                      black 82%,
                      transparent 100%
                    ),
                    linear-gradient(
                      to bottom,
                      transparent 0%,
                      black 18%,
                      black 82%,
                      transparent 100%
                    )
                  `,
                  maskImage: `
                    linear-gradient(
                      to right,
                      transparent 0%,
                      black 18%,
                      black 82%,
                      transparent 100%
                    ),
                    linear-gradient(
                      to bottom,
                      transparent 0%,
                      black 18%,
                      black 82%,
                      transparent 100%
                    )
                  `,
                  maskComposite: "intersect",
                  WebkitMaskComposite: "source-in",
                }}
              />
            )}

            {/* PANEL CONTENT */}
            <div className="relative z-10">
              <TerminalWindow
                indexLabel={item.indexLabel}
                reference={item.reference}
                status={isFocused ? "FOCUSED" : item.status ?? "NODE"}
                footerLeft={item.footerLeft ?? `LAYER / 0${idx + 1}`}
                footerRight={item.footerRight ?? item.reference}
                maxHeight={`calc(100dvh - var(--nav-height, 70px) - ${
                  GAP_BELOW_NAV + HEADER_HEIGHT + 32 + idx * STEP_Y
                }px)`}
                className={
                  debugColors
                    ? "bg-transparent border-transparent shadow-none"
                    : isFocused
                      ? "border-industrial-amber bg-obsidian shadow-[0_-18px_50px_rgba(0,0,0,0.96)]"
                      : "border-industrial-amber/60 bg-obsidian shadow-[0_-14px_36px_rgba(0,0,0,0.9)]"
                }
              >
                <div className="flex flex-col justify-between gap-4 py-1">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-warm-ash md:text-3xl">
                      {item.title}
                    </h3>

                    {item.subtitle && (
                      <span className="mt-1 block font-mono text-[10px] tracking-wider text-industrial-amber">
                        {item.subtitle}
                      </span>
                    )}

                    <p className="mt-3 max-w-3xl font-sans text-sm leading-7 text-warm-ash/75">
                      {item.description}
                    </p>
                  </div>

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-industrial-amber/30 bg-industrial-amber/5 px-2.5 py-1 font-mono text-[9px] tracking-wider text-warm-ash/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </TerminalWindow>
            </div>
          </div>
        );
      })}
    </>
  );
}
