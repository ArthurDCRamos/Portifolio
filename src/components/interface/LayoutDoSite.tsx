import type { ReactNode } from "react";

import CabecalhoSite, {
  type PaginaAtiva,
} from "./SiteHeader";

import RodapeSite from "./SiteFooter";

interface PropriedadesLayoutDoSite {
  children: ReactNode;
  paginaAtiva: PaginaAtiva;
  varianteCabecalho?: "overlay" | "solid";
  rolagemPorSecoes?: boolean;
}

export default function LayoutDoSite({
  children,
  paginaAtiva,
  varianteCabecalho = "solid",
  rolagemPorSecoes = false,
}: PropriedadesLayoutDoSite) {

  const classeRolagem = rolagemPorSecoes
    ? "encarte-rolagem-site h-svh min-h-0 overflow-x-clip overflow-y-auto"
    : "min-h-svh overflow-x-clip";

  return (
    <div className={`relative flex w-full flex-col bg-obsidian text-warm-ash ${classeRolagem}`}>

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