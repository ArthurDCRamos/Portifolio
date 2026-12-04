
"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function OrbitalStructure() {
  const structureRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const structure = structureRef.current;

    if (!structure) return;

    // Deslocamento responsivo e parallax pelo mouse.
    const targetX = state.size.width < 768 ? 0.35 : 1.4;
    const pointerX = state.pointer.x * 0.22;
    const pointerY = state.pointer.y * 0.1;

    structure.position.x = THREE.MathUtils.damp(
      structure.position.x,
      targetX + pointerX,
      4,
      delta
    );

    structure.rotation.y += delta * 0.11;

    structure.rotation.x = THREE.MathUtils.damp(
      structure.rotation.x,
      pointerY,
      4,
      delta
    );

    // Rotação independente do núcleo.
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.15;
      coreRef.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <group ref={structureRef}>
      {/* Anel orbital principal */}
      <mesh rotation={[1.12, 0.15, 0.32]}>
        <torusGeometry args={[1.72, 0.016, 8, 180]} />
        <meshStandardMaterial
          color="#D08B35"
          metalness={0.8}
          roughness={0.28}
          emissive="#713D13"
          emissiveIntensity={0.55}
        />
      </mesh>

      {/* Anel orbital secundário */}
      <mesh rotation={[0.35, 1.1, 0.1]}>
        <torusGeometry args={[2.08, 0.009, 8, 180]} />
        <meshStandardMaterial
          color="#C8B99F"
          metalness={0.7}
          roughness={0.45}
        />
      </mesh>

      {/* Núcleo geométrico */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color="#15191D"
          metalness={0.9}
          roughness={0.22}
          emissive="#8B531B"
          emissiveIntensity={0.35}
          wireframe
        />
      </mesh>

      {/* Núcleo interno luminoso */}
      <mesh scale={0.28}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#D99A42"
          metalness={0.85}
          roughness={0.22}
          emissive="#A85D16"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Campo energético interno */}
      <mesh scale={0.42}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial
          color="#F2A43D"
          transparent
          opacity={0.06}
          wireframe
        />
      </mesh>
    </group>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 7.8],
        fov: 42,
        near: 0.1,
        far: 100,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
    >
      {/* Fundo */}
      <color attach="background" args={["#08090B"]} />

      <fog attach="fog" args={["#08090B", 10, 24]} />

      {/* Iluminação */}
      <ambientLight intensity={0.45} />

      <directionalLight
        position={[4, 5, 6]}
        intensity={2.2}
        color="#FFF2DB"
      />

      <pointLight
        position={[-2, 1.5, 3]}
        intensity={7}
        color="#FFAD42"
        distance={11}
      />

      {/* Partículas */}
      <Stars
        radius={30}
        depth={50}
        count={1200}
        factor={2}
        saturation={0}
        fade
        speed={0.3}
      />

      {/* Plano de referência */}
      <gridHelper
        args={[32, 32, "#45341F", "#17191A"]}
        position={[0, -2.15, 0]}
      />

      {/* Estrutura principal */}
      <OrbitalStructure />
    </Canvas>
  );
}
