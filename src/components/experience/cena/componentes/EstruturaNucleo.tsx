import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import {
  PALETA,
  COR_AMBAR as HDR_AMBER,
  COR_VERMELHO as HDR_RED,
  COR_CLARA as HDR_PALE,
} from "../configuracao";

import {
  SOMBRA_VERTICE_NUCLEO as CORE_VERTEX_SHADER,
  SOMBRA_FRAGMENTO_NUCLEO as CORE_FRAGMENT_SHADER,
} from "../sombras";

import { CampoRede } from "./CampoRede";

/* =========================================================
   AURA CORE — ENERGY SHADERS
========================================================= */

const CORE_AURA_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewDirection;
  varying vec3 vLocalPosition;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);

    vNormalView = normalize(normalMatrix * normal);
    vViewDirection = normalize(-mvPosition.xyz);
    vLocalPosition = position;

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_AURA_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;

  varying vec3 vNormalView;
  varying vec3 vViewDirection;
  varying vec3 vLocalPosition;

  void main() {
    float facing = abs(
      dot(
        normalize(vNormalView),
        normalize(vViewDirection)
      )
    );

    // Halo concentrado nas bordas da esfera.
    float rim = pow(1.0 - facing, 2.0);

    // Energia interna difusa.
    float inner = pow(1.0 - facing, 0.8);

    // Variação procedural da energia.
    float wave = 0.5 + 0.5 * sin(
      vLocalPosition.x * 3.4 +
      vLocalPosition.y * 5.2 +
      vLocalPosition.z * 2.1 -
      uTime * 0.85
    );

    float pulse = 0.88 + 0.12 * sin(uTime * 0.75);

    float intensity =
      (rim * 0.80 + inner * 0.13) *
      (0.82 + wave * 0.18) *
      pulse;

    vec3 redEnergy = vec3(0.65, 0.025, 0.012);
    vec3 amberEnergy = vec3(1.10, 0.22, 0.035);

    vec3 energyColor = mix(
      redEnergy,
      amberEnergy,
      smoothstep(0.15, 0.90, wave)
    );

    float alpha = clamp(
      (rim * 0.17 + inner * 0.035) *
      (0.82 + wave * 0.18) *
      pulse,
      0.0,
      0.16
    );

    gl_FragColor = vec4(
      energyColor * intensity,
      alpha
    );
  }
`;

/* =========================================================
   OUTER LATTICE — ENERGY PULSE SHADERS
========================================================= */

const OUTER_PULSE_VERTEX_SHADER = /* glsl */ `
  attribute float aEdgeProgress;
  attribute float aEdgePhase;

  varying float vEdgeProgress;
  varying float vEdgePhase;

  void main() {
    vEdgeProgress = aEdgeProgress;
    vEdgePhase = aEdgePhase;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(position, 1.0);
  }
`;

const OUTER_PULSE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;

  varying float vEdgeProgress;
  varying float vEdgePhase;

  void main() {
    // O pulso percorre a aresta e retorna pelo mesmo caminho.
    float travel = abs(
      fract(uTime * 0.18 + vEdgePhase) * 2.0 - 1.0
    );

    float distanceToPulse = abs(vEdgeProgress - travel);

    // Núcleo luminoso.
    float core = exp(
      -pow(distanceToPulse / 0.035, 2.0)
    );

    // Halo ao redor do núcleo.
    float halo = exp(
      -pow(distanceToPulse / 0.13, 2.0)
    );

    float intensity = core + halo * 0.22;

    vec3 redEnergy = vec3(1.0, 0.075, 0.025);
    vec3 amberEnergy = vec3(1.4, 0.48, 0.10);

    vec3 energyColor = mix(
      redEnergy,
      amberEnergy,
      smoothstep(0.05, 0.95, core)
    );

    gl_FragColor = vec4(
      energyColor * intensity,
      clamp(intensity, 0.0, 1.0)
    );
  }
`;

/* =========================================================
   BACKGROUND BLOOM FIELD (100VW x 100VH)
========================================================= */

const BG_BLOOM_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BG_BLOOM_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uCoreScreenUv;
  uniform float uAspect;

  varying vec2 vUv;

  void main() {
    vec2 p = vUv - uCoreScreenUv;
    p.x *= uAspect;

    float dist = length(p);

    // Corta totalmente o halo longe do núcleo para não sobrar névoa
    float mascara = 1.0 - smoothstep(0.08, 0.65, dist);

    float haloLargo = exp(-dist * 5.6) * 0.24;
    float nucleoHalo = exp(-dist * 12.0) * 0.35;
    float onda = 0.92 + 0.08 * sin(uTime * 0.72 - dist * 5.0);

    // Zero verde/azul altos para não puxar para cinza
    vec3 vermelho = vec3(0.45, 0.006, 0.004);
    vec3 ambar = vec3(1.10, 0.22, 0.012);

    vec3 cor = mix(vermelho, ambar, smoothstep(0.1, 0.7, nucleoHalo));
    float forca = (haloLargo + nucleoHalo) * onda * mascara;

    gl_FragColor = vec4(cor * forca, clamp(forca, 0.0, 1.0));
  }
`;

function BackgroundBloomField({
  targetRef,
}: {
  targetRef: React.RefObject<THREE.Group | null>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { size, camera } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCoreScreenUv: { value: new THREE.Vector2(0.65, 0.5) },
      uAspect: { value: 16 / 9 },
    }),
    []
  );

  useEffect(() => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    return () => {
      mesh?.geometry.dispose();
      mat?.dispose();
    };
  }, []);

  useFrame((state) => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    if (!mesh || !mat) return;

    const distance = 28;
    mesh.position.copy(camera.position);
    mesh.quaternion.copy(camera.quaternion);
    mesh.translateZ(-distance);

    const aspect = size.width / Math.max(1, size.height);
    const fovRad = THREE.MathUtils.degToRad(
      (camera as THREE.PerspectiveCamera).fov || 42
    );
    const height = 2 * Math.tan(fovRad / 2) * distance;
    const width = height * aspect;
    mesh.scale.set(width * 1.18, height * 1.18, 1);

    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uAspect.value = aspect;

    if (targetRef.current) {
      const projected = targetRef.current.position.clone().project(camera);
      mat.uniforms.uCoreScreenUv.value.set(
        projected.x * 0.5 + 0.5,
        projected.y * 0.5 + 0.5
      );
    }
  });

  return (
    <mesh ref={meshRef} renderOrder={-10}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={BG_BLOOM_VERTEX_SHADER}
        fragmentShader={BG_BLOOM_FRAGMENT_SHADER}
        depthWrite={false}
        depthTest={false}
        toneMapped={false}
      />
    </mesh>
  );
}

/* =========================================================
   SPARSE WIREFRAME GEOMETRY
========================================================= */

function createSparseWireframeGeometry(
  radius: number,
  detail: number,
  keepRatio: number,
  seed: number
): THREE.BufferGeometry {
  const sourceGeometry = new THREE.IcosahedronGeometry(
    radius,
    detail
  );

  const edgesGeometry = new THREE.EdgesGeometry(
    sourceGeometry,
    1
  );

  const sourcePositions = edgesGeometry.getAttribute(
    "position"
  );

  const positions: number[] = [];
  const edgeProgress: number[] = [];
  const edgePhases: number[] = [];

  const retention = THREE.MathUtils.clamp(
    keepRatio,
    0,
    1
  );

  const edgeRandom = (index: number): number => {
    let value = Math.imul(index ^ seed, 0x45d9f3b);

    value = Math.imul(
      value ^ (value >>> 16),
      0x45d9f3b
    );

    value ^= value >>> 16;

    return (value >>> 0) / 4294967296;
  };

  const edgeCount = Math.floor(
    sourcePositions.count / 2
  );

  for (let edge = 0; edge < edgeCount; edge++) {
    if (edgeRandom(edge) > retention) continue;

    const start = edge * 2;
    const end = start + 1;

    const phase = edgeRandom(
      edge + edgeCount + 31000
    );

    positions.push(
      sourcePositions.getX(start),
      sourcePositions.getY(start),
      sourcePositions.getZ(start),

      sourcePositions.getX(end),
      sourcePositions.getY(end),
      sourcePositions.getZ(end)
    );

    edgeProgress.push(0, 1);
    edgePhases.push(phase, phase);
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "aEdgeProgress",
    new THREE.Float32BufferAttribute(edgeProgress, 1)
  );

  geometry.setAttribute(
    "aEdgePhase",
    new THREE.Float32BufferAttribute(edgePhases, 1)
  );

  geometry.computeBoundingSphere();

  sourceGeometry.dispose();
  edgesGeometry.dispose();

  return geometry;
}

/* =========================================================
   AURA CORE — COMPONENT
========================================================= */

function AuraCore() {
  const auraRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = elapsed;
    }

    if (auraRef.current) {
      const pulse =
        1 + Math.sin(elapsed * 0.72) * 0.018;

      auraRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <mesh
      ref={auraRef}
      renderOrder={-1}
    >
      <sphereGeometry args={[0.84, 32, 32]} />

      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={CORE_AURA_VERTEX_SHADER}
        fragmentShader={CORE_AURA_FRAGMENT_SHADER}
        transparent
        depthWrite={false}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

/* =========================================================
   ENERGY CORE
========================================================= */

function EnergyCore() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 } }),
    []
  );

  const groupRef = useRef<THREE.Group>(null);

  const wireframeGeometry = useMemo(
    () => createSparseWireframeGeometry(
      0.48,
      2,
      0.55,
      404
    ),
    []
  );

  useEffect(
    () => () => wireframeGeometry.dispose(),
    [wireframeGeometry]
  );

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
      <AuraCore />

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

      <lineSegments
        geometry={wireframeGeometry}
        rotation={[0.28, 0.42, 0.12]}
      >
        <lineBasicMaterial
          color={HDR_RED}
          transparent
          opacity={1.0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      <mesh>
        <sphereGeometry args={[0.105, 16, 16]} />

        <meshBasicMaterial
          color={HDR_PALE}
          toneMapped={false}
        />
      </mesh>

      <pointLight
        color={PALETA.ambar}
        intensity={3.4}
        distance={3.4}
      />
    </group>
  );
}

/* =========================================================
   SPHERICAL LATTICE
========================================================= */

function SphericalLattice() {
  const innerRef = useRef<THREE.LineSegments>(null);
  const middleRef = useRef<THREE.LineSegments>(null);

  const outerRef = useRef<THREE.Group>(null);
  const outerPulseMaterialRef = useRef<THREE.ShaderMaterial>(null);

  const outerPulseUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  const innerGeometry = useMemo(
    () => createSparseWireframeGeometry(
      0.94,
      3,
      0.40,
      101
    ),
    []
  );

  const middleGeometry = useMemo(
    () => createSparseWireframeGeometry(
      1.48,
      2,
      0.32,
      202
    ),
    []
  );

  const outerGeometry = useMemo(
    () => createSparseWireframeGeometry(
      1.97,
      1,
      0.35,
      303
    ),
    []
  );

  useEffect(
    () => () => {
      innerGeometry.dispose();
      middleGeometry.dispose();
      outerGeometry.dispose();
    },
    [innerGeometry, middleGeometry, outerGeometry]
  );

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;

    if (innerRef.current) {
      innerRef.current.rotation.y += delta * 0.085;
      innerRef.current.rotation.x -= delta * 0.032;

      const pulse =
        1 + Math.sin(elapsed * 1.1) * 0.035;

      innerRef.current.scale.setScalar(pulse);
    }

    if (middleRef.current) {
      middleRef.current.rotation.y -= delta * 0.055;
      middleRef.current.rotation.z += delta * 0.028;

      const pulse =
        1 + Math.sin(elapsed * 0.85 + 1.4) * 0.045;

      middleRef.current.scale.setScalar(pulse);
    }

    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.038;
      outerRef.current.rotation.x += delta * 0.022;

      const pulse =
        1 + Math.sin(elapsed * 0.65 + 2.8) * 0.055;

      outerRef.current.scale.setScalar(pulse);
    }

    if (outerPulseMaterialRef.current) {
      outerPulseMaterialRef.current.uniforms.uTime.value =
        elapsed;
    }
  });

  return (
    <>
      <lineSegments
        ref={innerRef}
        geometry={innerGeometry}
        rotation={[0.18, 0.28, 0.05]}
      >
        <lineBasicMaterial
          color={HDR_PALE}
          transparent
          opacity={0.105}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      <lineSegments
        ref={middleRef}
        geometry={middleGeometry}
        rotation={[-0.24, 0.52, 0.18]}
      >
        <lineBasicMaterial
          color={HDR_AMBER}
          transparent
          opacity={0.15}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      <group
        ref={outerRef}
        rotation={[0.31, -0.35, 0.22]}
      >
        <lineSegments geometry={outerGeometry}>
          <lineBasicMaterial
            color="#5e203f"
            transparent
            opacity={0.72}
            depthWrite={false}
            blending={THREE.NormalBlending}
            toneMapped={false}
          />
        </lineSegments>

        <lineSegments geometry={outerGeometry}>
          <shaderMaterial
            ref={outerPulseMaterialRef}
            uniforms={outerPulseUniforms}
            vertexShader={OUTER_PULSE_VERTEX_SHADER}
            fragmentShader={OUTER_PULSE_FRAGMENT_SHADER}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </lineSegments>
      </group>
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

    const isMobile = size.width < 768;
    const elapsed = state.clock.elapsedTime;

    const targetX = isMobile ? 0.58 : 1.42;
    const targetY = isMobile ? 0.05 : -0.02;
    const targetScale = isMobile ? 0.67 : 1.0;

    structure.position.x = THREE.MathUtils.damp(
      structure.position.x,
      targetX + state.pointer.x * 0.13,
      2.4,
      delta
    );

    structure.position.y = THREE.MathUtils.damp(
      structure.position.y,
      targetY +
        Math.sin(elapsed * 0.42) * 0.035 +
        state.pointer.y * 0.07,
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
      state.pointer.y * 0.075 +
        Math.sin(elapsed * 0.26) * 0.018,
      2.0,
      delta
    );
  });

  return (
    <>
      <BackgroundBloomField targetRef={structureRef} />

      <group
        ref={structureRef}
        position={basePosition}
        scale={baseScale}
      >
        <SphericalLattice />
        <CampoRede />
        <EnergyCore />
      </group>
    </>
  );
}