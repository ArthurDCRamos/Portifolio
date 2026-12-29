import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import {
  PALETA,
  COR_AMBAR as HDR_AMBER,
  COR_VERMELHO as HDR_RED,
  COR_CLARA as HDR_PALE,
  gerarSemente as seeded,
} from "../configuracao";
import {
  SOMBRA_VERTICE_NUCLEO as CORE_VERTEX_SHADER,
  SOMBRA_FRAGMENTO_NUCLEO as CORE_FRAGMENT_SHADER,
} from "../sombras";
import { AuraNucleo } from "./MateriaisRede";
import { CampoRede } from "./CampoRede";

function BackgroundField() {
  const geometry = useMemo(() => {
    const count = 550;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle = seeded(i + 700) * Math.PI * 2;
      const radius = 2.25 + seeded(i + 900) * 3.15;
      const y = (seeded(i + 1100) - 0.5) * 6.5;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = (seeded(i + 1300) - 0.5) * 5.5;
    }

    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return result;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.006;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.012;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        color="#8D6438"
        size={0.038}
        transparent
        opacity={0.94}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function EnergyCore() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = elapsed;
    }

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x += delta * 0.045;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[0.60, 4]} />
        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={CORE_VERTEX_SHADER}
          fragmentShader={CORE_FRAGMENT_SHADER}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh rotation={[0.28, 0.42, 0.12]}>
        <icosahedronGeometry args={[0.48, 2]} />
        <meshBasicMaterial
          color={HDR_RED}
          wireframe
          transparent
          opacity={1.0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.105, 16, 16]} />
        <meshBasicMaterial color={HDR_PALE} toneMapped={false} />
      </mesh>

      <pointLight color={PALETA.ambar} intensity={3.4} distance={3.4} />
    </group>
  );
}

/* =========================================================
   SPHERICAL LATTICE
========================================================= */

function SphericalLattice() {
  const innerRef = useRef<THREE.Mesh>(null);
  const middleRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;

    if (innerRef.current) {
      innerRef.current.rotation.y += delta * 0.085;
      innerRef.current.rotation.x -= delta * 0.032;
      const pulse = 1 + Math.sin(elapsed * 1.1) * 0.035;
      innerRef.current.scale.setScalar(pulse);
    }

    if (middleRef.current) {
      middleRef.current.rotation.y -= delta * 0.055;
      middleRef.current.rotation.z += delta * 0.028;
      const pulse = 1 + Math.sin(elapsed * 0.85 + 1.4) * 0.045;
      middleRef.current.scale.setScalar(pulse);
    }

    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.038;
      outerRef.current.rotation.x += delta * 0.022;
      const pulse = 1 + Math.sin(elapsed * 0.65 + 2.8) * 0.055;
      outerRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <>
      <mesh ref={innerRef} rotation={[0.18, 0.28, 0.05]}>
        <icosahedronGeometry args={[0.94, 3]} />
        <meshBasicMaterial
          color={HDR_PALE}
          wireframe
          transparent
          opacity={0.105}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={middleRef} rotation={[-0.24, 0.52, 0.18]}>
        <icosahedronGeometry args={[1.48, 2]} />
        <meshBasicMaterial
          color={HDR_AMBER}
          wireframe
          transparent
          opacity={0.15}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={outerRef} rotation={[0.31, -0.35, 0.22]}>
        <icosahedronGeometry args={[1.97, 1]} />
        <meshBasicMaterial
          color={HDR_RED}
          wireframe
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}

/* =========================================================
   MAIN CORE STRUCTURE
========================================================= */

export function EstruturaNucleo() {
  const structureRef = useRef<THREE.Group>(null);
  const { size } = useThree();
  const mobile = size.width < 768;

  const basePosition: [number, number, number] = mobile
    ? [0.58, 0.05, 0]
    : [1.42, -0.02, 0];
  const baseScale = mobile ? 0.67 : 1.0;

  useFrame((state, delta) => {
    const structure = structureRef.current;
    if (!structure) return;

    const mobile = size.width < 768;
    const elapsed = state.clock.elapsedTime;

    const targetX = mobile ? 0.58 : 1.42;
    const targetY = mobile ? 0.05 : -0.02;
    const targetScale = mobile ? 0.67 : 1.0;

    structure.position.x = THREE.MathUtils.damp(
      structure.position.x,
      targetX + state.pointer.x * 0.13,
      2.4,
      delta
    );

    structure.position.y = THREE.MathUtils.damp(
      structure.position.y,
      targetY + Math.sin(elapsed * 0.42) * 0.035 + state.pointer.y * 0.07,
      2.4,
      delta
    );

    const scale = THREE.MathUtils.damp(
      structure.scale.x,
      targetScale,
      2.8,
      delta
    );

    structure.scale.setScalar(scale);

    structure.rotation.y = THREE.MathUtils.damp(
      structure.rotation.y,
      elapsed * 0.055 + state.pointer.x * 0.10,
      2.0,
      delta
    );

    structure.rotation.x = THREE.MathUtils.damp(
      structure.rotation.x,
      state.pointer.y * 0.075 + Math.sin(elapsed * 0.26) * 0.018,
      2.0,
      delta
    );
  });

  return (
    <>
      <AuraNucleo position={basePosition} scale={baseScale} />
      <group ref={structureRef}>
        <BackgroundField />
        <SphericalLattice />
        <CampoRede />
        <EnergyCore />
      </group>
    </>
  );
}
