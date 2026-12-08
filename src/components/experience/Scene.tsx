"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";

/* =========================================================
   CORE / NEURAL ENTITY — v1.03
   Dense four-layer neural sphere, animated signals and expanded bloom.
========================================================= */

const PALETTE = {
  background: "#08090B",
  amber: "#C18A3D",
  red: "#A52A25",
  pale: "#F0D7A5",
};

const HDR_AMBER = new THREE.Color(2.25, 0.92, 0.28);
const HDR_RED = new THREE.Color(1.65, 0.20, 0.075);
const HDR_PALE = new THREE.Color(1.65, 1.15, 0.72);

const NODE_COUNT = 760;
const EDGE_COUNT = 3200;
const PARTICLE_COUNT = 800;

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPosition;

  void main() {
    vec3 p = position;

    float waveA = sin(position.x * 8.0 + uTime * 0.80)
                * sin(position.y * 7.0 - uTime * 0.63);
    float waveB = sin(position.z * 12.0 + position.y * 4.0 + uTime * 0.38);
    float waveC = sin(position.x * 17.0 - position.z * 11.0 + uTime * 0.57);
    float displacement = waveA * 0.024 + waveB * 0.016 + waveC * 0.008;

    p += normal * displacement;

    vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -viewPosition.xyz;
    vLocalPosition = p;

    gl_Position = projectionMatrix * viewPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDirection = normalize(vViewPosition);

    float fresnel = pow(1.0 - abs(dot(normal, viewDirection)), 1.7);
    float bands = 0.5 + 0.5 * sin(
      vLocalPosition.y * 15.0 + uTime * 1.55
      + sin(vLocalPosition.x * 7.0 + uTime * 0.3)
    );

    vec3 deepRed = vec3(0.72, 0.075, 0.025);
    vec3 warmAmber = vec3(1.45, 0.58, 0.13);
    vec3 energy = mix(deepRed, warmAmber, smoothstep(0.16, 0.88, bands));

    float alpha = 0.13 + fresnel * 0.46 + bands * 0.12;
    vec3 color = energy * (0.48 + fresnel * 1.45);

    gl_FragColor = vec4(color, alpha);
  }
`;

const AURA_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const AURA_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float d = length(p);

    float wideHalo = exp(-d * d * 2.15);
    float innerHalo = exp(-d * d * 8.2);
    float pulse = 0.94 + 0.06 * sin(uTime * 0.72);

    vec3 red = vec3(0.19, 0.018, 0.008);
    vec3 amber = vec3(0.34, 0.13, 0.025);
    vec3 color = mix(red, amber, smoothstep(0.0, 0.85, 1.0 - d));

    float alpha = (wideHalo * 0.34 + innerHalo * 0.22) * pulse;
    gl_FragColor = vec4(color, alpha);
  }
`;

type NetworkNode = {
  position: THREE.Vector3;
  layer: number;
};

type NetworkEdge = {
  a: number;
  b: number;
};

type NetworkData = {
  nodes: NetworkNode[];
  edges: NetworkEdge[];
  nodeGeometry: THREE.BufferGeometry;
  baseLines: THREE.BufferGeometry;
  signalLines: THREE.BufferGeometry;
  hotLines: THREE.BufferGeometry;
};

function seeded(index: number): number {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function createNetwork(): NetworkData {
  // Four overlapping spherical shells create a denser, layered neural volume.
  const layerConfig = [
    { count: 220, radius: 0.86, phase: 0.00 },
    { count: 200, radius: 1.24, phase: 0.31 },
    { count: 180, radius: 1.62, phase: 0.67 },
    { count: 160, radius: 1.98, phase: 1.03 },
  ];

  const nodes: NetworkNode[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  layerConfig.forEach((config, layer) => {
    for (let i = 0; i < config.count; i++) {
      const y = 1 - ((i + 0.5) / config.count) * 2;
      const ringRadius = Math.sqrt(1 - y * y);
      const angle = goldenAngle * i + config.phase;

      const direction = new THREE.Vector3(
        Math.cos(angle) * ringRadius,
        y,
        Math.sin(angle) * ringRadius
      );

      direction.applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        layer * 0.23
      );
      direction.applyAxisAngle(
        new THREE.Vector3(1, 0, 0),
        layer * -0.14
      );
      direction.applyAxisAngle(
        new THREE.Vector3(0, 0, 1),
        layer * 0.09
      );

      // Small deterministic radial offsets break the perfect-shell appearance.
      const radialVariation = (seeded(i + layer * 211) - 0.5) * 0.105;
      direction.multiplyScalar(config.radius + radialVariation);
      nodes.push({ position: direction, layer });
    }
  });

  // Build a controlled mix of local, adjacent-layer and long-range links.
  // This avoids the sparse outer triangles seen in the previous version.
  type Candidate = { a: number; b: number; score: number };
  const localCandidates: Candidate[] = [];
  const adjacentCandidates: Candidate[] = [];
  const crossCandidates: Candidate[] = [];

  for (let a = 0; a < nodes.length; a++) {
    for (let b = a + 1; b < nodes.length; b++) {
      const layerDistance = Math.abs(nodes[a].layer - nodes[b].layer);
      const distance = nodes[a].position.distanceTo(nodes[b].position);
      const noise = seeded(a * NODE_COUNT + b + layerDistance * 97) * 0.17;
      const candidate = { a, b, score: distance + noise };

      if (layerDistance === 0) {
        localCandidates.push(candidate);
      } else if (layerDistance === 1) {
        adjacentCandidates.push(candidate);
      } else {
        crossCandidates.push(candidate);
      }
    }
  }

  localCandidates.sort((a, b) => a.score - b.score);
  adjacentCandidates.sort((a, b) => a.score - b.score);
  crossCandidates.sort((a, b) => a.score - b.score);

  const edges: NetworkEdge[] = [];
  const edgeKeys = new Set<string>();

  const appendCandidates = (candidates: Candidate[], limit: number) => {
    let added = 0;

    for (const candidate of candidates) {
      if (edges.length >= EDGE_COUNT || added >= limit) break;

      const key = `${candidate.a}:${candidate.b}`;
      if (edgeKeys.has(key)) continue;

      edgeKeys.add(key);
      edges.push({ a: candidate.a, b: candidate.b });
      added++;
    }
  };

  // 1,500 links within shells, 1,400 between neighboring shells,
  // and 300 longer cross-links for the dense Rasputin-like network.
  appendCandidates(localCandidates, 1500);
  appendCandidates(adjacentCandidates, 1400);
  appendCandidates(crossCandidates, 300);

  // Defensive fill in case a future configuration changes the layer counts.
  if (edges.length < EDGE_COUNT) {
    const remaining = [
      ...localCandidates,
      ...adjacentCandidates,
      ...crossCandidates,
    ].sort((a, b) => a.score - b.score);
    appendCandidates(remaining, EDGE_COUNT - edges.length);
  }

  const basePositions: number[] = [];
  const signalPositions: number[] = [];
  const hotPositions: number[] = [];

  edges.forEach((edge, index) => {
    const start = nodes[edge.a].position;
    const end = nodes[edge.b].position;
    const segment = [...start.toArray(), ...end.toArray()];
    const layerDistance = Math.abs(nodes[edge.a].layer - nodes[edge.b].layer);

    basePositions.push(...segment);

    // A larger proportion of connections carries visible signal energy.
    if (layerDistance > 0 || index % 3 === 0) {
      signalPositions.push(...segment);
    }

    if (index % 19 === 0 || (layerDistance >= 2 && index % 4 === 0)) {
      hotPositions.push(...segment);
    }
  });

  const nodePositions: number[] = [];
  const nodeColors: number[] = [];

  nodes.forEach((node, index) => {
    nodePositions.push(...node.position.toArray());

    const color =
      index % 17 === 0
        ? HDR_RED
        : index % 6 === 0
          ? HDR_PALE
          : HDR_AMBER;

    nodeColors.push(color.r, color.g, color.b);
  });

  const nodeGeometry = new THREE.BufferGeometry();
  nodeGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(nodePositions, 3)
  );
  nodeGeometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(nodeColors, 3)
  );

  const makeLineGeometry = (positions: number[]) => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    return geometry;
  };

  return {
    nodes,
    edges,
    nodeGeometry,
    baseLines: makeLineGeometry(basePositions),
    signalLines: makeLineGeometry(signalPositions),
    hotLines: makeLineGeometry(hotPositions),
  };
}

/* =========================================================
   BACKGROUND AURA — broad amber/red screen-space halo
========================================================= */

function CoreAura() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh position={[0, 0, -2.35]} renderOrder={-2}>
      <planeGeometry args={[7.8, 7.8]} />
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

/* =========================================================
   BACKGROUND PARTICLES
========================================================= */

function BackgroundField() {
  const geometry = useMemo(() => {
    const count = 900;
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

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.006;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.012;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        color="#8D6438"
        size={0.038}
        transparent
        opacity={.94}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* =========================================================
   ANIMATED PARTICLES — move along selected graph edges
========================================================= */

type ParticleFlowProps = {
  network: NetworkData;
  count: number;
  color: THREE.Color;
  size: number;
  speedMin: number;
  speedMax: number;
};

function ParticleFlow({
  network,
  count,
  color,
  size,
  speedMin,
  speedMax,
}: ParticleFlowProps) {
  const particleData = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(new Float32Array(count * 3), 3)
    );

    const routes = Array.from({ length: count }, (_, index) => ({
      edgeIndex: (index * 37 + Math.floor(seeded(index + count) * network.edges.length)) % network.edges.length,
      phase: seeded(index + count * 3),
      speed: speedMin + seeded(index + count * 11) * (speedMax - speedMin),
      reverse: index % 2 === 0,
    }));

    return { geometry, routes };
  }, [count, network.edges, speedMax, speedMin]);

  useFrame((state) => {
    const position = particleData.geometry.getAttribute("position") as THREE.BufferAttribute;
    const elapsed = state.clock.elapsedTime;

    particleData.routes.forEach((route, index) => {
      const edge = network.edges[route.edgeIndex];
      const a = network.nodes[edge.a].position;
      const b = network.nodes[edge.b].position;

      let progress = (route.phase + elapsed * route.speed) % 1;
      if (route.reverse) progress = 1 - progress;

      position.setXYZ(
        index,
        THREE.MathUtils.lerp(a.x, b.x, progress),
        THREE.MathUtils.lerp(a.y, b.y, progress),
        THREE.MathUtils.lerp(a.z, b.z, progress)
      );
    });

    position.needsUpdate = true;
  });

  return (
    <points geometry={particleData.geometry} frustumCulled={false}>
      <pointsMaterial
        color={color}
        size={size}
        transparent
        opacity={.95}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

/* =========================================================
   NETWORK FIELD — 180 nodes / 500 connections
========================================================= */

function NetworkField() {
  const network = useMemo(() => createNetwork(), []);

  return (
    <>
      {/* 3,200 structural connections: the dark underlying network. */}
      <lineSegments geometry={network.baseLines}>
        <lineBasicMaterial
          color={HDR_AMBER}
          transparent
          opacity={0.19}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      {/* Cross-layer routes carry stronger red/amber signal. */}
      <lineSegments geometry={network.signalLines}>
        <lineBasicMaterial
          color={HDR_RED}
          transparent
          opacity={0.31}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      {/* Selected high-energy routes feed the bloom pass. */}
      <lineSegments geometry={network.hotLines}>
        <lineBasicMaterial
          color={HDR_PALE}
          transparent
          opacity={.68}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      {/* Broad, soft node halos sit behind the sharp points. */}
      <points geometry={network.nodeGeometry} frustumCulled={false}>
        <pointsMaterial
          color={HDR_AMBER}
          size={0.105}
          transparent
          opacity={0.13}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>

      {/* 760 sharp nodes with amber, pale and red variation. */}
      <points geometry={network.nodeGeometry} frustumCulled={false}>
        <pointsMaterial
          size={0.027}
          vertexColors
          transparent
          opacity={0.96}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>

      {/* 800 moving signals continuously travel along graph edges. */}
      <ParticleFlow
        network={network}
        count={PARTICLE_COUNT - 144}
        color={HDR_AMBER}
        size={0.026}
        speedMin={0.035}
        speedMax={0.12}
      />

      <ParticleFlow
        network={network}
        count={144}
        color={HDR_PALE}
        size={0.038}
        speedMin={0.055}
        speedMax={0.15}
      />
    </>
  );
}

/* =========================================================
   ENERGY CORE — deforming luminous sphere
========================================================= */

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
      {/* Distorted energetic volume. */}
      <mesh>
        <icosahedronGeometry args={[0.60, 6]} />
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

      {/* Fine inner computational lattice. */}
      <mesh rotation={[0.28, 0.42, 0.12]}>
        <icosahedronGeometry args={[0.48, 2]} />
        <meshBasicMaterial
          color={HDR_RED}
          wireframe
          transparent
          opacity={1.08}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* Small, high-intensity central point. */}
      <mesh>
        <sphereGeometry args={[0.105, 24, 24]} />
        <meshBasicMaterial
          color={HDR_PALE}
          toneMapped={false}
        />
      </mesh>

      <pointLight color={PALETTE.amber} intensity={3.4} distance={3.4} />
    </group>
  );
}

/* =========================================================
   SPHERICAL LATTICE — two subtle geometric boundaries
========================================================= */

function SphericalLattice() {
  return (
    <>
      {/* Fine inner mesh, partially hidden behind the neural graph. */}
      <mesh rotation={[0.18, 0.28, 0.05]}>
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

      {/* Mid shell adds the layered, computational silhouette. */}
      <mesh rotation={[-0.24, 0.52, 0.18]}>
        <icosahedronGeometry args={[1.48, 2]} />
        <meshBasicMaterial
          color={HDR_AMBER}
          wireframe
          transparent
          opacity={0.155}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* Faint outer boundary keeps the sphere readable at a distance. */}
      <mesh rotation={[0.31, -0.35, 0.22]}>
        <icosahedronGeometry args={[1.97, 1]} />
        <meshBasicMaterial
          color={HDR_RED}
          wireframe
          transparent
          opacity={0.575}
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

function CoreStructure() {
  const structureRef = useRef<THREE.Group>(null);
  const { size } = useThree();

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
    <group ref={structureRef}>
      <CoreAura />
      <BackgroundField />
      <SphericalLattice />
      <NetworkField />
      <EnergyCore />
    </group>
  );
}

/* =========================================================
   SCENE
========================================================= */

export default function Scene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 7.8],
        fov: 42,
        near: 0.1,
        far: 100,
      }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
    >
      <color attach="background" args={[PALETTE.background]} />
      <fog attach="fog" args={[PALETTE.background, 10, 24]} />

      <ambientLight intensity={0.22} />
      <pointLight
        position={[-2.8, 1.6, 3.2]}
        intensity={2.1}
        color={PALETTE.red}
        distance={9}
      />
      <pointLight
        position={[2.0, -1.5, 2.8]}
        intensity={1.6}
        color={PALETTE.amber}
        distance={8}
      />

      <CoreStructure />

      {/* Broad, soft glow. HDR nodes and signal lines feed this pass. */}
      <EffectComposer>
        <Bloom
          intensity={1.55}
          luminanceThreshold={0.62}
          luminanceSmoothing={0.20}
          mipmapBlur
          radius={0.94}
          levels={8}
        />
      </EffectComposer>
    </Canvas>
  );
}
