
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
}: TerminalWindowProps) {
  return (
    <section
      style={maxHeight ? { maxHeight } : undefined}
      className={`
        relative flex min-h-0 flex-col
        ${maxHeight ? "overflow-hidden" : ""}
        border border-industrial-amber/80
        ${
          glass
            ? "bg-obsidian/75 backdrop-blur-xl"
            : "bg-obsidian"
        }
        ${
          fullViewport
            ? "min-h-[calc(100dvh-var(--nav-height,70px)-2rem)] lg:h-[calc(100dvh-var(--nav-height,70px)-2rem)] lg:min-h-0"
            : ""
        }
        ${className}
      `}
    >
      {/* HEADER — FIXED */}
      <div className="flex min-h-8 shrink-0 items-stretch justify-between gap-3 border-b border-industrial-amber/40">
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
          <span className="font-mono text-[9px] tracking-wider text-industrial-amber/70">
            ● {status}
          </span>

          <span className="font-mono text-[9px] tracking-wider text-machine-grey">
            {reference}
          </span>
        </div>
      </div>

      {/* CONTENT — INTERNAL SCROLL */}
      <div
        className={`terminal-cell flex min-h-0 flex-1 flex-col ${
          maxHeight
            ? "justify-start overflow-y-auto overscroll-contain"
            : "justify-center"
        }`}
      >
        {children}
      </div>

      {/* FOOTER — FIXED */}
      {(footerLeft || footerRight) && (
        <div className="flex shrink-0 items-center justify-between border-t border-industrial-amber/40 px-5 py-3 md:px-7">
          <span className="terminal-meta">{footerLeft}</span>

          {footerRight && (
            <span className="terminal-meta">{footerRight}</span>
          )}
        </div>
      )}
    </section>
  );
}
