import { useEffect, useMemo } from "react";

import {
  LIMITE_PARTICULAS_FLUXO as MAX_FLOW_PARTICLES,
  QUANTIDADE_PARTICULAS as PARTICLE_COUNT,
  COR_AMBAR as HDR_AMBER,
  COR_CLARA as HDR_PALE,
  COR_VERMELHO as HDR_RED,
} from "../configuracao";
import { criarRede } from "../gerador-rede";
import {
  MaterialLinhasRede as GraphLineMaterial,
  MaterialNosRede as GraphNodeMaterial,
  BrasasDissolucao as DissolutionEmbers,
} from "./MateriaisRede";
import { FluxoParticulas } from "./FluxoParticulas";

export function CampoRede() {
  const network = useMemo(() => criarRede(), []);

  const safeParticleCount = Math.min(
    MAX_FLOW_PARTICLES,
    Math.max(0, Math.floor(PARTICLE_COUNT))
  );

  const highlightCount = Math.min(96, Math.floor(safeParticleCount * 0.12));

  useEffect(() => {
    return () => {
      network.nodeGeometry.dispose();
      network.dissolvingNodeGeometry.dispose();
      network.baseLines.dispose();
      network.signalLines.dispose();
      network.hotLines.dispose();
      network.dissolvingBaseLines.dispose();
      network.dissolvingSignalLines.dispose();
      network.dissolvingHotLines.dispose();
      network.emberGeometry.dispose();
    };
  }, [network]);

  return (
    <>
      <lineSegments geometry={network.baseLines} frustumCulled={false}>
        <GraphLineMaterial color={HDR_AMBER} opacity={0.11} dissolving={false} />
      </lineSegments>

      <lineSegments geometry={network.signalLines} frustumCulled={false}>
        <GraphLineMaterial color={HDR_RED} opacity={0.20} dissolving={false} />
      </lineSegments>

      <lineSegments geometry={network.hotLines} frustumCulled={false}>
        <GraphLineMaterial color={HDR_PALE} opacity={0.45} dissolving={false} />
      </lineSegments>

      <lineSegments geometry={network.dissolvingBaseLines} frustumCulled={false}>
        <GraphLineMaterial color={HDR_AMBER} opacity={0.11} dissolving={true} />
      </lineSegments>

      <lineSegments geometry={network.dissolvingSignalLines} frustumCulled={false}>
        <GraphLineMaterial color={HDR_RED} opacity={0.15} dissolving={true} />
      </lineSegments>

      <lineSegments geometry={network.dissolvingHotLines} frustumCulled={false}>
        <GraphLineMaterial color={HDR_PALE} opacity={0.90} dissolving={true} />
      </lineSegments>

      <points geometry={network.nodeGeometry} frustumCulled={false}>
        <GraphNodeMaterial size={7.0} opacity={0.13} dissolving={false} />
      </points>

      <points geometry={network.nodeGeometry} frustumCulled={false}>
        <GraphNodeMaterial size={2.5} opacity={0.96} dissolving={false} />
      </points>

      <points geometry={network.dissolvingNodeGeometry} frustumCulled={false}>
        <GraphNodeMaterial size={13.0} opacity={0.22} dissolving={true} />
      </points>

      <points geometry={network.dissolvingNodeGeometry} frustumCulled={false}>
        <GraphNodeMaterial size={5.2} opacity={1.0} dissolving={true} />
      </points>

      <DissolutionEmbers geometry={network.emberGeometry} />

      <FluxoParticulas
        rede={network}
        quantidadeTotal={safeParticleCount}
        quantidadeDestaques={highlightCount}
      />
    </>
  );
}
