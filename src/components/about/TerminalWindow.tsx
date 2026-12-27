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
}: TerminalWindowProps) {
  return (
    <section
      className={`
        relative flex flex-col
        border border-industrial-amber/80
        bg-obsidian
        ${fullViewport ? "min-h-[calc(100dvh-var(--nav-height,70px)-2rem)]" : ""}
        ${className}
      `}
    >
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

      <div className="terminal-cell flex flex-1 flex-col justify-center">
        {children}
      </div>

      {(footerLeft || footerRight) && (
        <div className="flex shrink-0 items-center justify-between border-t border-industrial-amber/40 px-5 py-3 md:px-7">
          <span className="terminal-meta">{footerLeft}</span>
          {footerRight && <span className="terminal-meta">{footerRight}</span>}
        </div>
      )}
    </section>
  );
}