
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
    <div className="relative flex min-h-screen flex-col bg-[#08090B] text-[#F2EEE6]">

      <SiteHeader
        activePage={activePage}
        variant={headerVariant}
      />

      <main className="flex-1">
        {children}
      </main>

      <SiteFooter />

    </div>
  );
}
