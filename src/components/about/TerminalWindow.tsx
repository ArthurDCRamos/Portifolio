
import type { ReactNode } from "react";

interface TerminalWindowProps {
  indexLabel: string;
  reference: string;
  status?: string;
  footerLeft?: string;
  footerRight?: string;
  className?: string;
  fullViewport?: boolean;
  children: ReactNode;
  glass?: boolean;
  maxHeight?: string;
  frameVariant?: "industrial" | "neutral";
}

export default function TerminalWindow({
  indexLabel,
  reference,
  status = "ACTIVE",
  footerLeft,
  footerRight,
  className = "",
  fullViewport = false,
  children,
  glass = false,
  maxHeight,
  frameVariant = "industrial",
}: TerminalWindowProps) {
  const isNeutral = frameVariant === "neutral";

  const frameClass = isNeutral
    ? "neutral-frame"
    : "industrial-frame";

  const surfaceClass = glass
    ? "bg-obsidian/75 backdrop-blur-xl"
    : isNeutral
      ? "bg-obsidian/50 backdrop-blur-xs"
      : "bg-obsidian";

  const cornerColor = isNeutral
    ? "border-machine-grey/80"
    : "border-amber-light";

  const dividerColor = isNeutral
    ? "border-machine-grey/25"
    : "border-industrial-amber/25";

  return (
    <section
      style={maxHeight ? { maxHeight } : undefined}
      className={`
        ${frameClass}
        relative flex min-h-0 flex-col
        ${maxHeight ? "overflow-hidden" : ""}
        ${surfaceClass}
        ${
          fullViewport
            ? "min-h-[calc(100dvh-var(--nav-height,70px)-2rem)] lg:h-[calc(100dvh-var(--nav-height,70px)-2rem)] lg:min-h-0"
            : ""
        }
        ${className}
      `}
    >
      {/* CANTONEIRAS SUPERIORES */}

      <span
        aria-hidden="true"
        className={`
          pointer-events-none absolute -top-px -left-px z-20
          h-2 w-2
          border-t-2 border-l-2
          ${cornerColor}
        `}
      />

      <span
        aria-hidden="true"
        className={`
          pointer-events-none absolute -top-px -right-px z-20
          h-2 w-2
          border-t-2 border-r-2
          ${cornerColor}
        `}
      />

      {/* HEADER */}

      <div
        className={`
          relative z-[1]
          flex min-h-8 shrink-0
          items-stretch justify-between gap-3
          border-b ${dividerColor}
        `}
      >
        <span
          className="
            inline-flex items-center
            bg-industrial-amber
            px-3 py-1.5
            font-mono text-[9px]
            leading-none tracking-widest
            text-obsidian
          "
        >
          {indexLabel}
        </span>

        <div className="flex items-center gap-3 px-3 py-1.5">
          <span className="
            font-mono text-[9px]
            tracking-wider text-industrial-amber/70
          ">
            ● {status}
          </span>

          <span className="
            font-mono text-[9px]
            tracking-wider text-machine-grey
          ">
            {reference}
          </span>
        </div>
      </div>

      {/* CONTENT */}

      <div
        className={`
          terminal-cell
          relative z-[1]
          flex min-h-0 flex-1 flex-col
          ${
            maxHeight
              ? "justify-start overflow-y-auto overscroll-contain"
              : "justify-center"
          }
        `}
      >
        {children}
      </div>

      {/* FOOTER */}

      {(footerLeft || footerRight) && (
        <div
          className={`
            relative z-[1]
            flex shrink-0 items-center justify-between
            border-t ${dividerColor}
            px-5 py-3 md:px-7
          `}
        >
          <span className="terminal-meta">
            {footerLeft}
          </span>

          {footerRight && (
            <span className="terminal-meta">
              {footerRight}
            </span>
          )}
        </div>
      )}

      {/* CANTONEIRAS INFERIORES */}

      <span
        aria-hidden="true"
        className={`
          pointer-events-none absolute -bottom-px -left-px z-20
          h-2 w-2
          border-b-2 border-l-2
          ${cornerColor}
        `}
      />

      <span
        aria-hidden="true"
        className={`
          pointer-events-none absolute -bottom-px -right-px z-20
          h-2 w-2
          border-b-2 border-r-2
          ${cornerColor}
        `}
      />
    </section>
  );
}
