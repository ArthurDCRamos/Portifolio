import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import {
  ALVO_NUCLEO as CORE_TARGET,
  FORCA_ATRACAO_NUCLEO as CORE_PULL_STRENGTH,
  VELOCIDADE_ATRACAO_NUCLEO as CORE_PULL_SPEED,
  COR_AMBAR as HDR_AMBER,
  COR_CLARA as HDR_PALE,
  LIMITE_PARTICULAS_FLUXO as MAX_FLOW_PARTICLES,
  gerarSemente as seeded,
} from "../configuracao";
import type { DadosRede as NetworkData, NoRede as NetworkNode } from "../tipos";

function computeAnimatedNodeBuffer(
  nodes: NetworkNode[],
  elapsed: number,
  outBuffer: Float32Array,
) {
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    let x = node.position.x;
    let y = node.position.y;
    let z = node.position.z;

    const radius = Math.hypot(x, y, z);
    const invR = radius > 0.0001 ? 1 / radius : 0;
    const dirX = radius > 0.0001 ? x * invR : 0;
    const dirY = radius > 0.0001 ? y * invR : 1;
    const dirZ = radius > 0.0001 ? z * invR : 0;

    const radialMotion = (
      Math.sin(elapsed * node.motionSpeed + node.motionPhase) +
      0.35 * Math.sin(elapsed * node.motionSpeed * 0.47 + node.motionPhase * 1.7)
    ) * node.motionAmplitude;

    x += dirX * radialMotion;
    y += dirY * radialMotion;
    z += dirZ * radialMotion;

    if (node.corePull > 0) {
      const coreWave = 0.5 - 0.5 * Math.cos(elapsed * CORE_PULL_SPEED + node.motionPhase);
      const coreAmount = Math.pow(coreWave, 1.4) * node.corePull * CORE_PULL_STRENGTH;

      x += (CORE_TARGET.x - x) * coreAmount;
      y += (CORE_TARGET.y - y) * coreAmount;
      z += (CORE_TARGET.z - z) * coreAmount;

      const swirlAngle = coreAmount * (2.2 + node.seed * 1.5);
      const s = Math.sin(swirlAngle);
      const c = Math.cos(swirlAngle);
      const nx = x * c - z * s;
      const nz = x * s + z * c;
      x = nx;
      z = nz;
    }

    const idx = i * 3;
    outBuffer[idx] = x;
    outBuffer[idx + 1] = y;
    outBuffer[idx + 2] = z;
  }
}

interface PropriedadesFluxoParticulas {
  rede: NetworkData;
  quantidadeTotal: number;
  quantidadeDestaques: number;
}

export function FluxoParticulas({
  rede,
  quantidadeTotal,
  quantidadeDestaques,
}: PropriedadesFluxoParticulas) {
  const atributoPosicaoRef = useRef<THREE.BufferAttribute>(null);
  const posicoesNosRef = useRef<Float32Array>(new Float32Array(rede.nodes.length * 3));

  const dados = useMemo(() => {
    const edgeLen = rede.flowEdges.length;
    const bounded = Math.min(Math.max(0, Math.floor(quantidadeTotal)), MAX_FLOW_PARTICLES);
    const validCount = edgeLen > 0 ? Math.min(bounded, edgeLen * 4) : 0;

    const positions = new Float32Array(validCount * 3);
    const colors = new Float32Array(validCount * 3);
    const edgeIndices = new Uint32Array(validCount);
    const phases = new Float32Array(validCount);
    const speeds = new Float32Array(validCount);
    const reverseFlags = new Uint8Array(validCount);
    const highlightStart = Math.max(0, validCount - quantidadeDestaques);

    for (let i = 0; i < validCount; i++) {
      const isHighlight = i >= highlightStart;
      const speedMin = isHighlight ? 0.055 : 0.035;
      const speedMax = isHighlight ? 0.15 : 0.12;
      const col = isHighlight ? HDR_PALE : HDR_AMBER;

      edgeIndices[i] = (i * 37 + Math.floor(seeded(i + validCount) * edgeLen)) % edgeLen;
      phases[i] = seeded(i + validCount * 3);
      speeds[i] = speedMin + seeded(i + validCount * 11) * (speedMax - speedMin);
      reverseFlags[i] = i % 2 === 0 ? 1 : 0;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    return { positions, colors, edgeIndices, phases, speeds, reverseFlags };
  }, [rede, quantidadeTotal, quantidadeDestaques]);

  useFrame((state) => {
    const atributoPosicao = atributoPosicaoRef.current;
    if (!atributoPosicao || dados.edgeIndices.length === 0 || rede.flowEdges.length === 0) return;

    const elapsed = state.clock.elapsedTime;
    const nodePositions = posicoesNosRef.current;
    computeAnimatedNodeBuffer(rede.nodes, elapsed, nodePositions);

    const out = atributoPosicao.array as Float32Array;
    for (let i = 0; i < dados.edgeIndices.length; i++) {
      const edge = rede.flowEdges[dados.edgeIndices[i]];
      const o = i * 3;
      if (!edge) {
        out[o] = 0;
        out[o + 1] = 0;
        out[o + 2] = 0;
        continue;
      }

      const ia = edge.a * 3;
      const ib = edge.b * 3;
      let progress = (dados.phases[i] + elapsed * dados.speeds[i]) % 1;
      if (progress < 0) progress += 1;
      if (dados.reverseFlags[i] === 1) progress = 1 - progress;

      out[o] = nodePositions[ia] + (nodePositions[ib] - nodePositions[ia]) * progress;
      out[o + 1] = nodePositions[ia + 1] + (nodePositions[ib + 1] - nodePositions[ia + 1]) * progress;
      out[o + 2] = nodePositions[ia + 2] + (nodePositions[ib + 2] - nodePositions[ia + 2]) * progress;
    }

    atributoPosicao.needsUpdate = true;
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          ref={atributoPosicaoRef}
          attach="attributes-position"
          args={[dados.positions, 3]}
          usage={THREE.DynamicDrawUsage}
        />
        <bufferAttribute attach="attributes-color" args={[dados.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.03}
        transparent
        opacity={0.95}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}
