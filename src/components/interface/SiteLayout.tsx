
import type { ReactNode } from "react";

import SiteHeader, { type ActivePage } from "./SiteHeader";
import SiteFooter from "./SiteFooter";

interface SiteLayoutProps {
  children: ReactNode;
  activePage: ActivePage;
  headerVariant?: "overlay" | "solid";
}

export default function SiteLayout({
  children,
  activePage,
  headerVariant = "solid",
}: SiteLayoutProps) {
  return (
    <div className="
      relative flex min-h-svh w-full
      flex-col overflow-x-clip
      bg-obsidian text-warm-ash
    ">

      {/* GLOBAL NAVIGATION */}
      <SiteHeader
        activePage={activePage}
        variant={headerVariant}
      />

      {/* PAGE CONTENT */}
      <main className="
        relative z-0
        min-w-0 w-full
        flex-1
      ">
        {children}
      </main>

      {/* GLOBAL FOOTER */}
      <SiteFooter />

    </div>
  );
}
