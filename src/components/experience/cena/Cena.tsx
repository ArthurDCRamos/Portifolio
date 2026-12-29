"use client";

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";

import { PALETA } from "./configuracao";
import { EstruturaNucleo } from "./componentes/EstruturaNucleo";
import { LimitadorQuadros } from "./componentes/LimitadorQuadros";

export default function Cena() {
  return (
    <Canvas
      frameloop="never"
      camera={{
        position: [0, 0, 7.8],
        fov: 42,
        near: 0.1,
        far: 100,
      }}
      dpr={[1, 1.25]}
      gl={{
        antialias: false,
        alpha: false,
        powerPreference: "default",
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
    >
      <LimitadorQuadros />

      <color attach="background" args={[PALETA.fundo]} />
      <fog attach="fog" args={[PALETA.fundo, 10, 24]} />

      <ambientLight intensity={0.22} />
      <pointLight
        position={[-2.8, 1.6, 3.2]}
        intensity={2.1}
        color={PALETA.vermelho}
        distance={9}
      />
      <pointLight
        position={[2.0, -1.5, 2.8]}
        intensity={1.6}
        color={PALETA.ambar}
        distance={8}
      />

      <EstruturaNucleo />

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={1.19}
          luminanceThreshold={1.82}
          luminanceSmoothing={0.14}
          mipmapBlur
          radius={0.85}
          levels={5}
        />
      </EffectComposer>
    </Canvas>
  );
}
