
"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

import TerminalWindow from "./TerminalWindow";

import styles from "@/styles/sticky-layer-stack.module.css";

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
  debugColors = false,
}: StickyLayerStackProps) {
  const [activeId, setActiveId] = useState<string>(
    items[0]?.id ?? "",
  );

  // Header permanece acima dos cards do próprio grupo.
  const headerZIndex = 1000 + baseZIndex;

  return (
    <>
      {/* ==================================================
          NODE VIEW — HEADER
      ================================================== */}

      <div
        className={`
          
          sticky relative
          flex w-full max-w-full
          flex-wrap items-center justify-between gap-3
          px-4
          ${
            debugColors
              ? "border-4 border-[#00e65b] bg-[#062914] shadow-[0_0_0_2px_#00e65b]"
              : "industrial-frame bg-obsidian"
          }
        `}
        style={{
          height: `${HEADER_HEIGHT}px`,
          top: `calc(var(--nav-height, 70px) + ${GAP_BELOW_NAV}px)`,
          zIndex: headerZIndex,
        }}
      >
        {/* CANTONEIRAS */}

        {!debugColors && (
          <>
            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute -top-px -left-px z-20
                h-2.5 w-2.5
                border-t-2 border-l-2
                border-amber-light
              "
            />

            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute -top-px -right-px z-20
                h-2.5 w-2.5
                border-t-2 border-r-2
                border-amber-light
              "
            />

            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute -bottom-px -left-px z-20
                h-2.5 w-2.5
                border-b-2 border-l-2
                border-amber-light
              "
            />

            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute -bottom-px -right-px z-20
                h-2.5 w-2.5
                border-b-2 border-r-2
                border-amber-light
              "
            />
          </>
        )}

        {/* IDENTIFICACAO DA SECAO */}

        <span
          className={`
            relative z-[1]
            truncate
            font-mono text-[10px] tracking-widest
            ${
              debugColors
                ? "text-[#00e65b]"
                : "text-industrial-amber"
            }
          `}
        >
          {sectionLabel}
        </span>

        {/* INDICE DOS CARDS */}

        <div className="relative z-[1] flex items-center gap-2">
          {items.map((item) => {
            const isActive = activeId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-pressed={isActive}
                className={`
                  border px-2 py-0.5
                  font-mono text-[9px] tracking-wider
                  transition-colors
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-amber-light
                  ${
                    isActive
                      ? "border-industrial-amber bg-industrial-amber text-obsidian"
                      : "border-industrial-amber/30 text-warm-ash/75 hover:border-industrial-amber hover:text-industrial-amber"
                  }
                `}
              >
                {item.reference}
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================================================
          CARDS — STICKY LAYER STACK
      ================================================== */}

      {items.map((item, idx) => {
        const isFocused = activeId === item.id;
        const isLast = idx === items.length - 1;

        const stickyTop = `calc(
          var(--nav-height, 70px) +
          ${GAP_BELOW_NAV + HEADER_HEIGHT + 16 + idx * STEP_Y}px
        )`;

        return (
          <div
            key={item.id}
            onClick={() => setActiveId(item.id)}
            className={`
              sticky relative
              cursor-pointer
              transition-shadow duration-200
              ${stackOriginClass}
              ${cardWidthClass}
              ${
                debugColors
                  ? "border-4 border-[#1e88ff] bg-[#071933] shadow-[0_0_0_2px_#1e88ff]"
                  : ""
              }
            `}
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

            {!debugColors && idx === 0 && (
              <div
                aria-hidden="true"
                className={styles.externalGlassBlur}
              />
            )}

            {/* PANEL CONTENT */}

            <div className="relative z-10">
              <TerminalWindow
                indexLabel={item.indexLabel}
                reference={item.reference}
                status={
                  isFocused
                    ? "FOCUSED"
                    : item.status ?? "NODE"
                }
                footerLeft={
                  item.footerLeft ?? `LAYER / 0${idx + 1}`
                }
                footerRight={item.footerRight ?? item.reference}
                maxHeight={`calc(
                  100dvh - var(--nav-height, 70px) -
                  ${GAP_BELOW_NAV + HEADER_HEIGHT + 32 + idx * STEP_Y}px
                )`}
                className={
                  debugColors
                    ? "bg-transparent border-transparent shadow-none"
                    : isFocused
                      ? "bg-obsidian shadow-[var(--sticky-card-shadow-focused)]"
                      : "bg-obsidian shadow-[var(--sticky-card-shadow-default)]"
                }
              >
                <div className="flex flex-col justify-between gap-4 py-1">
                  {/* IDENTIFICACAO */}

                  <div>
                    <h3 className="
                      font-display text-2xl font-medium
                      text-warm-ash md:text-3xl
                    ">
                      {item.title}
                    </h3>

                    {item.subtitle && (
                      <span className="
                        mt-1 block
                        font-mono text-[10px] tracking-wider
                        text-industrial-amber
                      ">
                        {item.subtitle}
                      </span>
                    )}

                    <p className="
                      mt-3 max-w-3xl
                      font-sans text-sm leading-7
                      text-warm-ash/75
                    ">
                      {item.description}
                    </p>
                  </div>

                  {/* TAGS */}

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="
                            border border-industrial-amber/30
                            bg-industrial-amber/5
                            px-2.5 py-1
                            font-mono text-[9px] tracking-wider
                            text-warm-ash/80
                          "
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
