import * as THREE from "three";

import {
  BRASAS_POR_GRUPO as EMBERS_PER_GROUP,
  QUANTIDADE_CONEXOES as EDGE_COUNT,
  QUANTIDADE_GRUPOS_DISSOLUCAO as DISSOLVE_GROUP_COUNT,
  QUANTIDADE_NOS as NODE_COUNT,
  QUANTIDADE_NOS_PRINCIPAIS as PRIMARY_NODE_COUNT,

  PROPORCAO_LINHAS_SIGNAL as SIGNAL_LINE_RATIO,
  PROPORCAO_LINHAS_HOT as HOT_LINE_RATIO,
  COR_AMBAR as HDR_AMBER,
  COR_VERMELHO as HDR_RED,
  COR_CLARA as HDR_PALE,

  gerarSemente as seeded,
} from "./configuracao";

import type {
  ConexaoRede as NetworkEdge,
  DadosRede as NetworkData,
  NoRede as NetworkNode,
} from "./tipos";

/* =========================================================
   NODE MOTION ASSIGNMENT
========================================================= */

function assignRandomNodeMotion(nodes: NetworkNode[]) {
  const indices = nodes.map((_, index) => index);

  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(seeded(i + 16600) * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  const primarySet = new Set(
    indices.slice(0, Math.min(PRIMARY_NODE_COUNT, nodes.length))
  );

  nodes.forEach((node, index) => {
    const isOuterLayer = node.layer === 3;
    const isPrimary = primarySet.has(index);

    node.corePull = isPrimary ? 1 : 0;
    node.extraGroup = isPrimary ? 0 : 1;
    node.seed = seeded(index + 4000);

    if (isOuterLayer) {
      node.motionSpeed = 0.95 + seeded(index + 12000) * 1.55;
      node.motionPhase = seeded(index + 13000) * Math.PI * 2;
      node.motionAmplitude = 0.42 + seeded(index + 14000) * 0.48;
      return;
    }

    node.motionSpeed = isPrimary
      ? 0.75 + seeded(index + 12000) * 1.45
      : 0.50 + seeded(index + 12000) * 0.95;

    node.motionPhase = seeded(index + 13000) * Math.PI * 2;

    node.motionAmplitude = isPrimary
      ? 0.34 + seeded(index + 14000) * 0.46
      : 0.12 + seeded(index + 14000) * 0.20;
  });
}

/* =========================================================
   DISSOLUTION GROUP ASSIGNMENT
========================================================= */

function assignDissolveGroups(
  nodes: NetworkNode[],
  edges: NetworkEdge[]
) {
  const adjacency: number[][] = Array.from(
    { length: nodes.length },
    () => []
  );

  edges.forEach((edge) => {
    adjacency[edge.a].push(edge.b);
    adjacency[edge.b].push(edge.a);
  });

  const groupSeeds: THREE.Vector3[] = [];

  for (let group = 0; group < DISSOLVE_GROUP_COUNT; group++) {
    let seedIndex = -1;

    if (group === 0) {
      seedIndex = Math.floor(seeded(9100) * nodes.length);
    } else {
      let bestDistance = -1;

      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].dissolveGroup >= 0) continue;

        let nearestSeedDistance = Infinity;

        for (const seed of groupSeeds) {
          const distance = nodes[i].position.distanceTo(seed);

          if (distance < nearestSeedDistance) {
            nearestSeedDistance = distance;
          }
        }

        if (nearestSeedDistance > bestDistance) {
          bestDistance = nearestSeedDistance;
          seedIndex = i;
        }
      }
    }

    if (seedIndex < 0) break;

    const offset =
      (group / DISSOLVE_GROUP_COUNT + seeded(group + 8100) * 0.10) % 1;

    const targetSize =
      18 + Math.floor(seeded(group + 8200) * 8);

    const assignToGroup = (index: number) => {
      nodes[index].dissolveGroup = group;
      nodes[index].dissolveOffset = offset;
    };

    const queue = [seedIndex];
    let queueIndex = 0;
    let assignedCount = 0;

    assignToGroup(seedIndex);
    assignedCount++;

    groupSeeds.push(nodes[seedIndex].position.clone());

    while (
      queueIndex < queue.length &&
      assignedCount < targetSize
    ) {
      const current = queue[queueIndex++];

      const neighbors = adjacency[current].filter(
        (index) => nodes[index].dissolveGroup < 0
      ).sort(
        (a, b) =>
          seeded(a * 71 + group * 911) -
          seeded(b * 71 + group * 911)
      );

      for (const neighbor of neighbors) {
        if (assignedCount >= targetSize) break;
        if (nodes[neighbor].dissolveGroup >= 0) continue;

        assignToGroup(neighbor);
        queue.push(neighbor);
        assignedCount++;
      }
    }
  }

  edges.forEach((edge, index) => {
    const groupA = nodes[edge.a].dissolveGroup;
    const groupB = nodes[edge.b].dissolveGroup;

    if (groupA >= 0 && groupB >= 0 && groupA !== groupB) {
      edge.dissolveGroup =
        seeded(index + 7300) > 0.5 ? groupA : groupB;
    } else {
      edge.dissolveGroup = Math.max(groupA, groupB);
    }
  });
}

/* =========================================================
   GEOMETRY HELPERS
========================================================= */

function getNodeColor(index: number): THREE.Color {
  if (index % 17 === 0) return HDR_RED;
  if (index % 6 === 0) return HDR_PALE;

  return HDR_AMBER;
}

/* =========================================================
   NODE GEOMETRY
========================================================= */

function makeNodeGeometry(
  nodes: NetworkNode[],
  indices: number[]
): THREE.BufferGeometry {
  const n = indices.length;

  const positions = new Float32Array(n * 3);
  const colors = new Float32Array(n * 3);
  const offsets = new Float32Array(n);
  const seeds = new Float32Array(n);
  const corePulls = new Float32Array(n);
  const extraGroups = new Float32Array(n);
  const motionSpeeds = new Float32Array(n);
  const motionPhases = new Float32Array(n);
  const motionAmplitudes = new Float32Array(n);

  indices.forEach((index, i) => {
    const node = nodes[index];
    const color = getNodeColor(index);

    positions[i * 3] = node.position.x;
    positions[i * 3 + 1] = node.position.y;
    positions[i * 3 + 2] = node.position.z;

    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;

    offsets[i] = node.dissolveOffset;
    seeds[i] = node.seed;
    corePulls[i] = node.corePull;
    extraGroups[i] = node.extraGroup;
    motionSpeeds[i] = node.motionSpeed;
    motionPhases[i] = node.motionPhase;
    motionAmplitudes[i] = node.motionAmplitude;
  });

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.BufferAttribute(colors, 3)
  );

  geometry.setAttribute(
    "aOffset",
    new THREE.BufferAttribute(offsets, 1)
  );

  geometry.setAttribute(
    "aSeed",
    new THREE.BufferAttribute(seeds, 1)
  );

  geometry.setAttribute(
    "aCorePull",
    new THREE.BufferAttribute(corePulls, 1)
  );

  geometry.setAttribute(
    "aExtraGroup",
    new THREE.BufferAttribute(extraGroups, 1)
  );

  geometry.setAttribute(
    "aMotionSpeed",
    new THREE.BufferAttribute(motionSpeeds, 1)
  );

  geometry.setAttribute(
    "aMotionPhase",
    new THREE.BufferAttribute(motionPhases, 1)
  );

  geometry.setAttribute(
    "aMotionAmplitude",
    new THREE.BufferAttribute(motionAmplitudes, 1)
  );

  return geometry;
}

/* =========================================================
   LINE GEOMETRY
========================================================= */

type LineArrays = {
  positions: number[];

  startPositions: number[];
  endPositions: number[];

  startMotion: number[];
  endMotion: number[];

  startMeta: number[];
  endMeta: number[];

  lineAlong: number[];
  lineSide: number[];
};

function createEmptyLineArrays(): LineArrays {
  return {
    positions: [],

    startPositions: [],
    endPositions: [],

    startMotion: [],
    endMotion: [],

    startMeta: [],
    endMeta: [],

    lineAlong: [],
    lineSide: [],
  };
}

/* =========================================================
   APPEND LINE
   Cada conexão é construída com dois triângulos.
   Os atributos dos dois nós são preservados por vértice.
========================================================= */

function appendLine(
  target: LineArrays,
  edge: NetworkEdge,
  nodes: NetworkNode[]
) {
  const start = nodes[edge.a];
  const end = nodes[edge.b];

  const dissolving = edge.dissolveGroup >= 0;

  const groupNode = dissolving
    ? start.dissolveGroup === edge.dissolveGroup
      ? start
      : end
    : null;

  const offset = groupNode?.dissolveOffset ?? 0;

  const affectedStart =
    dissolving && start.dissolveGroup === edge.dissolveGroup
      ? 1
      : 0;

  const affectedEnd =
    dissolving && end.dissolveGroup === edge.dissolveGroup
      ? 1
      : 0;

  // Dois triângulos formando uma faixa.
  // along: posição entre o início e o fim.
  // side: lado da faixa, usado pelo vertex shader.
  const vertexLayout = [
    [0, -1],
    [1, -1],
    [1, 1],

    [0, -1],
    [1, 1],
    [0, 1],
  ] as const;

  for (const [along, side] of vertexLayout) {
    // Posição-base interpolada.
    target.positions.push(
      THREE.MathUtils.lerp(
        start.position.x,
        end.position.x,
        along
      ),
      THREE.MathUtils.lerp(
        start.position.y,
        end.position.y,
        along
      ),
      THREE.MathUtils.lerp(
        start.position.z,
        end.position.z,
        along
      )
    );

    // Posição original do primeiro nó.
    target.startPositions.push(
      start.position.x,
      start.position.y,
      start.position.z
    );

    // Posição original do segundo nó.
    target.endPositions.push(
      end.position.x,
      end.position.y,
      end.position.z
    );

    // Movimento do primeiro nó:
    // speed, phase, amplitude, corePull.
    target.startMotion.push(
      start.motionSpeed,
      start.motionPhase,
      start.motionAmplitude,
      start.corePull
    );

    // Movimento do segundo nó.
    target.endMotion.push(
      end.motionSpeed,
      end.motionPhase,
      end.motionAmplitude,
      end.corePull
    );

    // Metadados do primeiro nó:
    // extraGroup, seed, dissolveOffset, affected.
    target.startMeta.push(
      start.extraGroup,
      start.seed,
      offset,
      affectedStart
    );

    // Metadados do segundo nó.
    target.endMeta.push(
      end.extraGroup,
      end.seed,
      offset,
      affectedEnd
    );

    target.lineAlong.push(along);
    target.lineSide.push(side);
  }
}

/* =========================================================
   CREATE LINE BUFFER GEOMETRY
========================================================= */

function makeLineGeometry(
  arrays: LineArrays
): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(arrays.positions, 3)
  );

  geometry.setAttribute(
    "aPositionStart",
    new THREE.Float32BufferAttribute(arrays.startPositions, 3)
  );

  geometry.setAttribute(
    "aPositionEnd",
    new THREE.Float32BufferAttribute(arrays.endPositions, 3)
  );

  geometry.setAttribute(
    "aMotionStart",
    new THREE.Float32BufferAttribute(arrays.startMotion, 4)
  );

  geometry.setAttribute(
    "aMotionEnd",
    new THREE.Float32BufferAttribute(arrays.endMotion, 4)
  );

  geometry.setAttribute(
    "aMetaStart",
    new THREE.Float32BufferAttribute(arrays.startMeta, 4)
  );

  geometry.setAttribute(
    "aMetaEnd",
    new THREE.Float32BufferAttribute(arrays.endMeta, 4)
  );

  geometry.setAttribute(
    "aLineAlong",
    new THREE.Float32BufferAttribute(arrays.lineAlong, 1)
  );

  geometry.setAttribute(
    "aLineSide",
    new THREE.Float32BufferAttribute(arrays.lineSide, 1)
  );

  return geometry;
}

/* =========================================================
   EMBER GEOMETRY
========================================================= */

function makeEmberGeometry(
  nodes: NetworkNode[]
): THREE.BufferGeometry {
  const groupMembers: number[][] = Array.from(
    { length: DISSOLVE_GROUP_COUNT },
    () => []
  );

  nodes.forEach((node, index) => {
    if (node.dissolveGroup >= 0) {
      groupMembers[node.dissolveGroup].push(index);
    }
  });

  const positions: number[] = [];
  const colors: number[] = [];
  const velocities: number[] = [];
  const offsets: number[] = [];
  const delays: number[] = [];
  const sizes: number[] = [];
  const seeds: number[] = [];
  const motionSpeeds: number[] = [];
  const motionPhases: number[] = [];
  const motionAmplitudes: number[] = [];

  for (let group = 0; group < DISSOLVE_GROUP_COUNT; group++) {
    const members = groupMembers[group];

    if (members.length === 0) continue;

    for (let i = 0; i < EMBERS_PER_GROUP; i++) {
      const seed = group * 1000 + i * 31 + 5000;

      const selected = Math.floor(
        seeded(seed) * members.length
      );

      const node = nodes[members[selected]];
      const radial = node.position.clone().normalize();

      const randomDirection = new THREE.Vector3(
        seeded(seed + 1) - 0.5,
        seeded(seed + 2) * 0.5,
        seeded(seed + 3) - 0.5
      ).normalize();

      const velocity = radial
        .multiplyScalar(0.42 + seeded(seed + 4) * 0.55)
        .add(
          randomDirection.multiplyScalar(
            0.16 + seeded(seed + 9) * 0.28
          )
        );

      const colorSeed = seeded(seed + 5);

      const color = colorSeed > 0.84
        ? HDR_PALE
        : colorSeed > 0.62
          ? HDR_RED
          : HDR_AMBER;

      positions.push(
        node.position.x,
        node.position.y,
        node.position.z
      );

      velocities.push(
        velocity.x,
        velocity.y,
        velocity.z
      );

      colors.push(
        color.r,
        color.g,
        color.b
      );

      offsets.push(node.dissolveOffset);
      delays.push(seeded(seed + 6) * 0.12);
      sizes.push(3.5 + seeded(seed + 7) * 5.0);
      seeds.push(seeded(seed + 8));
      motionSpeeds.push(node.motionSpeed);
      motionPhases.push(node.motionPhase);
      motionAmplitudes.push(node.motionAmplitude);
    }
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(colors, 3)
  );

  geometry.setAttribute(
    "aVelocity",
    new THREE.Float32BufferAttribute(velocities, 3)
  );

  geometry.setAttribute(
    "aOffset",
    new THREE.Float32BufferAttribute(offsets, 1)
  );

  geometry.setAttribute(
    "aDelay",
    new THREE.Float32BufferAttribute(delays, 1)
  );

  geometry.setAttribute(
    "aSize",
    new THREE.Float32BufferAttribute(sizes, 1)
  );

  geometry.setAttribute(
    "aSeed",
    new THREE.Float32BufferAttribute(seeds, 1)
  );

  geometry.setAttribute(
    "aMotionSpeed",
    new THREE.Float32BufferAttribute(motionSpeeds, 1)
  );

  geometry.setAttribute(
    "aMotionPhase",
    new THREE.Float32BufferAttribute(motionPhases, 1)
  );

  geometry.setAttribute(
    "aMotionAmplitude",
    new THREE.Float32BufferAttribute(motionAmplitudes, 1)
  );

  return geometry;
}

/* =========================================================
   NETWORK GENERATION
========================================================= */

export function createNetwork(): NetworkData {
  const perLayer = Math.floor(NODE_COUNT / 4);

  const layerConfig = [
    { count: perLayer, radius: 0.86, phase: 0.00 },
    { count: perLayer, radius: 1.24, phase: 0.31 },
    { count: perLayer, radius: 1.62, phase: 0.67 },
    {
      count: NODE_COUNT - perLayer * 3,
      radius: 1.98,
      phase: 1.03,
    },
  ];

  const nodes: NetworkNode[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  layerConfig.forEach((config, layer) => {
    for (let i = 0; i < config.count; i++) {
      const y = 1 - ((i + 0.5) / config.count) * 2;

      const ringRadius = Math.sqrt(
        Math.max(0, 1 - y * y)
      );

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

      const radialVariation =
        (seeded(i + layer * 211) - 0.5) * 0.105;

      direction.multiplyScalar(
        config.radius + radialVariation
      );

      nodes.push({
        position: direction,
        layer,
        dissolveGroup: -1,
        dissolveOffset: 0,
        corePull: 0,
        extraGroup: 0,
        motionSpeed: 0,
        motionPhase: 0,
        motionAmplitude: 0,
        seed: 0,
      });
    }
  });

  type Candidate = {
    a: number;
    b: number;
    score: number;
  };

  const localCandidates: Candidate[] = [];
  const adjacentCandidates: Candidate[] = [];
  const crossCandidates: Candidate[] = [];

  for (let a = 0; a < nodes.length; a++) {
    for (let b = a + 1; b < nodes.length; b++) {
      const layerDistance = Math.abs(
        nodes[a].layer - nodes[b].layer
      );

      const distance = nodes[a].position.distanceTo(
        nodes[b].position
      );

      const noise =
        seeded(a * NODE_COUNT + b + layerDistance * 97) * 0.17;

      const candidate = {
        a,
        b,
        score: distance + noise,
      };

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

  const appendCandidates = (
    candidates: Candidate[],
    limit: number
  ) => {
    let added = 0;

    for (const candidate of candidates) {
      if (edges.length >= EDGE_COUNT || added >= limit) break;

      const key = `${candidate.a}:${candidate.b}`;

      if (edgeKeys.has(key)) continue;

      edgeKeys.add(key);

      edges.push({
        a: candidate.a,
        b: candidate.b,
        dissolveGroup: -1,
      });

      added++;
    }
  };

  appendCandidates(
    localCandidates,
    Math.floor(EDGE_COUNT * 0.55)
  );

  appendCandidates(
    adjacentCandidates,
    Math.floor(EDGE_COUNT * 0.38)
  );

  appendCandidates(
    crossCandidates,
    Math.floor(EDGE_COUNT * 0.07)
  );

  if (edges.length < EDGE_COUNT) {
    const remaining = [
      ...localCandidates,
      ...adjacentCandidates,
      ...crossCandidates,
    ].sort((a, b) => a.score - b.score);

    appendCandidates(
      remaining,
      EDGE_COUNT - edges.length
    );
  }

  assignRandomNodeMotion(nodes);
  assignDissolveGroups(nodes, edges);

  /* =======================================================
     NODE GEOMETRIES
  ======================================================= */

  const stableNodeIndices: number[] = [];
  const dissolvingNodeIndices: number[] = [];

  nodes.forEach((node, index) => {
    if (node.dissolveGroup >= 0) {
      dissolvingNodeIndices.push(index);
    } else {
      stableNodeIndices.push(index);
    }
  });

  const nodeGeometry = makeNodeGeometry(
    nodes,
    stableNodeIndices
  );

  const dissolvingNodeGeometry = makeNodeGeometry(
    nodes,
    dissolvingNodeIndices
  );

  /* =======================================================
     LINE ARRAYS
  ======================================================= */

  const stableLines = {
    base: createEmptyLineArrays(),
    signal: createEmptyLineArrays(),
    hot: createEmptyLineArrays(),
  };

  const dissolvingLines = {
    base: createEmptyLineArrays(),
    signal: createEmptyLineArrays(),
    hot: createEmptyLineArrays(),
  };

  const signalThreshold = THREE.MathUtils.clamp(
    SIGNAL_LINE_RATIO,
    0,
    1
  );

  const hotThreshold = THREE.MathUtils.clamp(
    HOT_LINE_RATIO,
    0,
    signalThreshold
  );

  edges.forEach((edge, index) => {
    const dissolving = edge.dissolveGroup >= 0;

    const target = dissolving
      ? dissolvingLines
      : stableLines;

    // Conexões principais.
    appendLine(target.base, edge, nodes);

    const layerSeed = seeded(index + 51000);

    // Conexões de sinal.
    if (layerSeed < signalThreshold) {
      appendLine(target.signal, edge, nodes);
    }

    // Conexões de destaque.
    if (layerSeed < hotThreshold) {
      appendLine(target.hot, edge, nodes);
    }
  });

  const flowEdges = edges.filter(
    (edge) => edge.dissolveGroup < 0
  );

  /* =======================================================
     NETWORK DATA
  ======================================================= */

  return {
    nodes,
    edges,
    flowEdges,

    nodeGeometry,
    dissolvingNodeGeometry,

    baseLines: makeLineGeometry(stableLines.base),
    signalLines: makeLineGeometry(stableLines.signal),
    hotLines: makeLineGeometry(stableLines.hot),

    dissolvingBaseLines: makeLineGeometry(
      dissolvingLines.base
    ),

    dissolvingSignalLines: makeLineGeometry(
      dissolvingLines.signal
    ),

    dissolvingHotLines: makeLineGeometry(
      dissolvingLines.hot
    ),

    emberGeometry: makeEmberGeometry(nodes),
  };
}

export { createNetwork as criarRede };