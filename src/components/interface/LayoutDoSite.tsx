
import type { ReactNode } from "react";

import CabecalhoSite, {
  type PaginaAtiva,
} from "./SiteHeader";

import RodapeSite from "./SiteFooter";

interface PropriedadesLayoutDoSite {
  children: ReactNode;
  paginaAtiva: PaginaAtiva;
  varianteCabecalho?: "overlay" | "solid";
}

export default function LayoutDoSite({
  children,
  paginaAtiva,
  varianteCabecalho = "solid",
}: PropriedadesLayoutDoSite) {
  return (
    <div className="relative flex min-h-svh w-full flex-col overflow-x-clip bg-obsidian text-warm-ash">

      <CabecalhoSite
        paginaAtiva={paginaAtiva}
        variante={varianteCabecalho}
      />

      <main className="relative min-w-0 w-full flex-1">
        {children}
      </main>

      <RodapeSite />

    </div>
  );
}
