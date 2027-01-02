
import LayoutDoSite from "@/components/interface/LayoutDoSite";

import HeroInicio from "@/components/home/HeroInicio";
import ExploradorTerminalInicio from "@/components/home/ExploradorTerminalInicio";

export default function HomePage() {
  return (
    <LayoutDoSite
      paginaAtiva="home"
      varianteCabecalho="overlay"
      rolagemPorSecoes
    >
      <HeroInicio />
      <ExploradorTerminalInicio />
    </LayoutDoSite>
  );
}
