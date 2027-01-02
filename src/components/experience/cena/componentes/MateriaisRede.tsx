import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import {
  ALVO_NUCLEO as CORE_TARGET,
  FORCA_ATRACAO_NUCLEO as CORE_PULL_STRENGTH,
  VELOCIDADE_ATRACAO_NUCLEO as CORE_PULL_SPEED,
  ESPESSURA_LINHAS_REDE as NETWORK_LINE_WIDTH,
} from "../configuracao";

import {
  SOMBRA_VERTICE_LINHAS_REDE as GRAPH_LINE_VERTEX_SHADER,
  SOMBRA_FRAGMENTO_LINHAS_REDE as GRAPH_LINE_FRAGMENT_SHADER,
  SOMBRA_VERTICE_NOS_REDE as GRAPH_NODE_VERTEX_SHADER,
  SOMBRA_FRAGMENTO_NOS_REDE as GRAPH_NODE_FRAGMENT_SHADER,
  SOMBRA_VERTICE_BRASAS as EMBER_VERTEX_SHADER,
  SOMBRA_FRAGMENTO_BRASAS as EMBER_FRAGMENT_SHADER,
  SOMBRA_VERTICE_AURA as AURA_VERTEX_SHADER,
  SOMBRA_FRAGMENTO_AURA as AURA_FRAGMENT_SHADER,
} from "../sombras";

type GraphLineMaterialProps = {
  color: THREE.Color;
  opacity: number;
  dissolving: boolean;
};

type GraphNodeMaterialProps = {
  size: number;
  opacity: number;
  dissolving: boolean;
};

/* =========================================================
   NETWORK LINE MATERIAL
========================================================= */

function GraphLineMaterial({
  color,
  opacity,
  dissolving,
}: GraphLineMaterialProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: color.clone() },
      uOpacity: { value: opacity },
      uDissolving: { value: dissolving ? 1 : 0 },

      uCoreTarget: { value: CORE_TARGET.clone() },
      uCorePullStrength: { value: CORE_PULL_STRENGTH },
      uCorePullSpeed: { value: CORE_PULL_SPEED },

      uLineWidth: { value: NETWORK_LINE_WIDTH },
      uResolution: { value: new THREE.Vector2(1, 1) },
    }),
    [color, opacity, dissolving]
  );

  useFrame((state) => {
    if (!materialRef.current) return;

    const materialUniforms = materialRef.current.uniforms;

    materialUniforms.uTime.value = state.clock.elapsedTime;

    materialUniforms.uResolution.value.set(
      Math.max(state.size.width, 1),
      Math.max(state.size.height, 1)
    );
  });

  return (
    <shaderMaterial
      ref={materialRef}
      uniforms={uniforms}
      vertexShader={GRAPH_LINE_VERTEX_SHADER}
      fragmentShader={GRAPH_LINE_FRAGMENT_SHADER}
      transparent
      depthWrite={false}
      blending={THREE.AdditiveBlending}
      toneMapped={false}
      side={THREE.DoubleSide}
    />
  );
}

/* =========================================================
   NETWORK NODE MATERIAL
========================================================= */

function GraphNodeMaterial({
  size,
  opacity,
  dissolving,
}: GraphNodeMaterialProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: size },
      uOpacity: { value: opacity },
      uDissolving: { value: dissolving ? 1 : 0 },

      uCoreTarget: { value: CORE_TARGET.clone() },
      uCorePullStrength: { value: CORE_PULL_STRENGTH },
      uCorePullSpeed: { value: CORE_PULL_SPEED },
    }),
    [size, opacity, dissolving]
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value =
        state.clock.elapsedTime;
    }
  });

  return (
    <shaderMaterial
      ref={materialRef}
      uniforms={uniforms}
      vertexShader={GRAPH_NODE_VERTEX_SHADER}
      fragmentShader={GRAPH_NODE_FRAGMENT_SHADER}
      transparent
      depthWrite={false}
      blending={THREE.AdditiveBlending}
      toneMapped={false}
    />
  );
}

/* =========================================================
   DISSOLUTION EMBERS
========================================================= */

function DissolutionEmbers({
  geometry,
}: {
  geometry: THREE.BufferGeometry;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value =
        state.clock.elapsedTime;
    }
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={EMBER_VERTEX_SHADER}
        fragmentShader={EMBER_FRAGMENT_SHADER}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

/* =========================================================
   CORE AURA
========================================================= */

function CoreAura({
  position,
  scale,
}: {
  position: [number, number, number];
  scale: number;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(
    () => new THREE.PlaneGeometry(13.8, 7.8),
    []
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value =
        state.clock.elapsedTime;
    }
  });

  useEffect(
    () => () => geometry.dispose(),
    [geometry]
  );

  return (
    <mesh
      geometry={geometry}
      position={[position[0], position[1], -2.35]}
      scale={scale}
      renderOrder={-2}
    >
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={AURA_VERTEX_SHADER}
        fragmentShader={AURA_FRAGMENT_SHADER}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

// Nomes publicos em portugues para uso pelos demais modulos.
export {
  GraphLineMaterial as MaterialLinhasRede,
  GraphNodeMaterial as MaterialNosRede,
  DissolutionEmbers as BrasasDissolucao,
  CoreAura as AuraNucleo,
};