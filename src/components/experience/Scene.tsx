"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";

/* =========================================================
   CORE / NEURAL ENTITY — (UNIFIED FLOW + DISPOSE)
========================================================= */

const PALETTE = {
  background: "#08090B",
  amber: "#C18A3D",
  red: "#A52A25",
  pale: "#F0D7A5",
};

const HDR_AMBER = new THREE.Color(1.45, 0.58, 0.16);
const HDR_RED = new THREE.Color(1.25, 0.15, 0.055);
const HDR_PALE = new THREE.Color(1.20, 0.82, 0.48);

const NODE_COUNT = 340;
const EDGE_COUNT = 1200;
const PARTICLE_COUNT = 1200;

const MAX_FLOW_PARTICLES = 1200;

const DISSOLVE_GROUP_COUNT = 8;
const EMBERS_PER_GROUP = 20;
const DISSOLVE_CYCLE_SECONDS = 18;

const NODE_MOTION_TIME_SCALE = 0.15;
const PRIMARY_NODE_COUNT = 220;

/* MEDIDA DE SEGURANÇA CONTRA OVER GPU */

const MAX_FPS = 60;
const FRAME_INTERVAL = 1000 / MAX_FPS;

const CORE_TARGET = new THREE.Vector3(0, 0, 0);
const CORE_PULL_STRENGTH = 0.92;
const CORE_PULL_SPEED = 0.85;

const DISSOLVE_CYCLE_GLSL = DISSOLVE_CYCLE_SECONDS.toFixed(1);

/* TO ANIMATION */

const IDLE_TIMEOUT_MS = 600;
const CONTEXT_RESTORE_COOLDOWN_MS = 1500;

function seeded(index: number): number {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

/* =========================================================
   SHADERS — ENERGY CORE
========================================================= */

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

    float displacement = waveA * 0.024
                       + waveB * 0.016
                       + waveC * 0.008;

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

/* =========================================================
   SHADERS — BACKGROUND AURA
========================================================= */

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

/* =========================================================
   SHADERS — GRAPH LINES
========================================================= */

const GRAPH_LINE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uDissolving;
  uniform vec3 uCoreTarget;
  uniform float uCorePullStrength;
  uniform float uCorePullSpeed;

  attribute float aOffset;
  attribute float aSeed;
  attribute float aAffected;
  attribute float aCorePull;
  attribute float aExtraGroup;
  attribute float aMotionSpeed;
  attribute float aMotionPhase;
  attribute float aMotionAmplitude;

  varying float vAlpha;

  void main() {
    float len = length(position);
    vec3 radial = len > 0.0001 ? position / len : vec3(0.0, 1.0, 0.0);
    vec3 upRef = abs(radial.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(radial, upRef));
    float motionTime = uTime * ${NODE_MOTION_TIME_SCALE.toFixed(2)};

    float radialWave = (
      sin(motionTime * aMotionSpeed + aMotionPhase)
      + 0.35 * sin(motionTime * aMotionSpeed * 0.47 + aMotionPhase * 1.7)
    ) * aMotionAmplitude;

    float relWave = sin(motionTime * (aMotionSpeed * 0.85 + uCorePullSpeed * 0.25) + aMotionPhase * 1.3);
    float relScale = aCorePull * uCorePullStrength;
    vec3 relativeOffset = radial * (radialWave * (1.0 + relScale * 0.5))
                        + tangent * (relWave * aMotionAmplitude * 0.35 * relScale);

    float slowSpeed = uCorePullSpeed * 0.20;
    float altCycle = sin(motionTime * slowSpeed + aMotionPhase)
                   + 0.4 * cos(motionTime * (slowSpeed * 0.65) + aMotionPhase * 1.7);
    vec3 altOffset = (tangent * altCycle + radial * (altCycle * 0.45))
                   * (aMotionAmplitude * 0.65)
                   * aExtraGroup;

    vec3 p = position + relativeOffset + altOffset;

    float phase = fract(uTime / ${DISSOLVE_CYCLE_GLSL} + aOffset);
    float fadeOut = 1.0 - smoothstep(0.45, 0.72, phase);
    float fadeIn = smoothstep(0.78, 0.96, phase);
    float dissolveVisibility = clamp(fadeOut + fadeIn, 0.0, 1.0);

    float pullIn = smoothstep(0.20, 0.56, phase)
                 * (1.0 - smoothstep(0.68, 0.94, phase));
    float dissolveAmount = pow(pullIn, 1.35) * aAffected * uDissolving;

    p = mix(p, uCoreTarget, clamp(dissolveAmount * 0.92, 0.0, 0.96));

    float distToCore = distance(p, uCoreTarget);
    float nearFactor = 1.0 - smoothstep(0.55, 2.25, distToCore);
    float proximityAlpha = mix(1.0, nearFactor, aExtraGroup);

    float activeDissolve = uDissolving * aAffected;
    float visibility = mix(1.0, dissolveVisibility, activeDissolve);

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    vAlpha = visibility * proximityAlpha * (0.80 + aSeed * 0.20);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const GRAPH_LINE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;

  void main() {
    gl_FragColor = vec4(uColor, vAlpha * uOpacity);
  }
`;

/* =========================================================
   SHADERS — GRAPH NODES
========================================================= */

const GRAPH_NODE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uOpacity;
  uniform float uDissolving;
  uniform vec3 uCoreTarget;
  uniform float uCorePullStrength;
  uniform float uCorePullSpeed;

  attribute vec3 color;
  attribute float aOffset;
  attribute float aSeed;
  attribute float aCorePull;
  attribute float aExtraGroup;
  attribute float aMotionSpeed;
  attribute float aMotionPhase;
  attribute float aMotionAmplitude;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float len = length(position);
    vec3 radial = len > 0.0001 ? position / len : vec3(0.0, 1.0, 0.0);
    vec3 upRef = abs(radial.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(radial, upRef));

    float motionTime = uTime * ${NODE_MOTION_TIME_SCALE.toFixed(2)};

    float radialWave = (
      sin(motionTime * aMotionSpeed + aMotionPhase)
      + 0.35 * sin(motionTime * aMotionSpeed * 0.47 + aMotionPhase * 1.7)
    ) * aMotionAmplitude;

    float relWave = sin(
      motionTime * (aMotionSpeed * 0.85 + uCorePullSpeed * 0.25)
      + aMotionPhase * 1.3
    );
    float relScale = aCorePull * uCorePullStrength;
    vec3 relativeOffset = radial * (radialWave * (1.0 + relScale * 0.5))
                        + tangent * (relWave * aMotionAmplitude * 0.35 * relScale);

    float slowSpeed = uCorePullSpeed * 0.20;
    float altCycle = sin(motionTime * slowSpeed + aMotionPhase)
                   + 0.4 * cos(motionTime * (slowSpeed * 0.65) + aMotionPhase * 1.7);
    vec3 altOffset = (tangent * altCycle + radial * (altCycle * 0.45))
                   * (aMotionAmplitude * 0.65)
                   * aExtraGroup;

    vec3 p = position + relativeOffset + altOffset;

    float phase = fract(uTime / ${DISSOLVE_CYCLE_GLSL} + aOffset);
    float pullIn = smoothstep(0.20, 0.56, phase)
                 * (1.0 - smoothstep(0.68, 0.94, phase));
    float dissolveAmount = pow(pullIn, 1.35) * uDissolving;

    p = mix(p, uCoreTarget, clamp(dissolveAmount * 0.92, 0.0, 0.96));

    float distToCore = distance(p, uCoreTarget);
    float normalizedDistance = distToCore / max(len, 0.0001);
    float nearFactor = 1.0 - smoothstep(0.60, 0.75, normalizedDistance);
    float coreOpacity = mix(0.24, 1.0, nearFactor);
    float visibility = mix(1.0, coreOpacity, uDissolving);

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    float motionHighlight = clamp(
      length(relativeOffset + altOffset) * 0.5 + dissolveAmount * 0.75,
      0.0,
      1.2
    );

    vColor = color * (1.0 + motionHighlight * 0.5);
    vAlpha = visibility * uOpacity * (0.80 + aSeed * 0.20);

    float dynamicSize = uSize * (1.0 + motionHighlight * 0.45);
    gl_PointSize = dynamicSize * (11.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const GRAPH_NODE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float distanceToCenter = length(gl_PointCoord - vec2(0.5));
    float edge = 1.0 - smoothstep(0.18, 0.5, distanceToCenter);
    float center = 1.0 - smoothstep(0.0, 0.20, distanceToCenter);
    vec3 color = vColor * (0.90 + center * 0.45);

    gl_FragColor = vec4(color, edge * vAlpha);
  }
`;

/* =========================================================
   SHADERS — DISSOLUTION EMBERS
========================================================= */

const EMBER_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;

  attribute vec3 color;
  attribute vec3 aVelocity;
  attribute float aOffset;
  attribute float aDelay;
  attribute float aSize;
  attribute float aSeed;
  attribute float aMotionSpeed;
  attribute float aMotionPhase;
  attribute float aMotionAmplitude;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float phase = fract(uTime / ${DISSOLVE_CYCLE_GLSL} + aOffset);
    float start = 0.345 + aDelay * 0.18;
    float end = 0.69;

    float emberActive = step(start, phase) * (1.0 - step(end, phase));
    float age = clamp((phase - start) / (end - start), 0.0, 1.0);

    vec3 p = position;
    vec3 radial = normalize(position);

    float radialMotion = (
      sin(uTime * aMotionSpeed + aMotionPhase)
      + 0.20 * sin(uTime * aMotionSpeed * 0.47 + aMotionPhase * 1.7)
    ) * aMotionAmplitude;

    p += radial * radialMotion;

    float pullIn = smoothstep(0.20, 0.56, phase);
    p = mix(p, vec3(0.0), clamp(pow(pullIn, 1.35) * 0.92, 0.0, 0.96));

    p += aVelocity * (age * 0.85);
    p.y += age * (0.55 + aSeed * 0.75);

    float turbulence = sin(uTime * 3.2 + aSeed * 28.0);
    p.x += turbulence * age * 0.09;
    p.z += cos(uTime * 2.7 + aSeed * 21.0) * age * 0.09;

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);

    float fadeIn = smoothstep(0.0, 0.06, age);
    float fadeOut = 1.0 - smoothstep(0.64, 1.0, age);
    float flicker = 0.70 + 0.30 * sin(uTime * 8.0 + aSeed * 40.0);

    vColor = color;
    vAlpha = emberActive * fadeIn * fadeOut * flicker;

    gl_PointSize = aSize * (11.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const EMBER_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float distanceToCenter = length(gl_PointCoord - vec2(0.5));
    float softEdge = 1.0 - smoothstep(0.12, 0.5, distanceToCenter);
    float hotCenter = 1.0 - smoothstep(0.0, 0.22, distanceToCenter);
    vec3 color = vColor * (1.05 + hotCenter * 0.85);

    gl_FragColor = vec4(color, softEdge * vAlpha);
  }
`;

/* =========================================================
   NETWORK TYPES
========================================================= */

type NetworkNode = {
  position: THREE.Vector3;
  layer: number;
  dissolveGroup: number;
  dissolveOffset: number;
  corePull: number;
  extraGroup: number;
  motionSpeed: number;
  motionPhase: number;
  motionAmplitude: number;
  seed: number;
};

type NetworkEdge = {
  a: number;
  b: number;
  dissolveGroup: number;
};

type NetworkData = {
  nodes: NetworkNode[];
  edges: NetworkEdge[];
  flowEdges: NetworkEdge[];
  nodeGeometry: THREE.BufferGeometry;
  dissolvingNodeGeometry: THREE.BufferGeometry;
  baseLines: THREE.BufferGeometry;
  signalLines: THREE.BufferGeometry;
  hotLines: THREE.BufferGeometry;
  dissolvingBaseLines: THREE.BufferGeometry;
  dissolvingSignalLines: THREE.BufferGeometry;
  dissolvingHotLines: THREE.BufferGeometry;
  emberGeometry: THREE.BufferGeometry;
};

/* =========================================================
   RANDOM NODE MOVEMENT SELECTION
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

function assignDissolveGroups(nodes: NetworkNode[], edges: NetworkEdge[]) {
  const adjacency: number[][] = Array.from({ length: nodes.length }, () => []);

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
          if (distance < nearestSeedDistance) nearestSeedDistance = distance;
        }

        if (nearestSeedDistance > bestDistance) {
          bestDistance = nearestSeedDistance;
          seedIndex = i;
        }
      }
    }

    if (seedIndex < 0) break;

    const offset = (group / DISSOLVE_GROUP_COUNT + seeded(group + 8100) * 0.10) % 1;
    const targetSize = 18 + Math.floor(seeded(group + 8200) * 8);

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

    while (queueIndex < queue.length && assignedCount < targetSize) {
      const current = queue[queueIndex++];

      const neighbors = adjacency[current]
        .filter((index) => nodes[index].dissolveGroup < 0)
        .sort(
          (a, b) =>
            seeded(a * 71 + group * 911) - seeded(b * 71 + group * 911)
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
      edge.dissolveGroup = seeded(index + 7300) > 0.5 ? groupA : groupB;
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
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("aOffset", new THREE.BufferAttribute(offsets, 1));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute("aCorePull", new THREE.BufferAttribute(corePulls, 1));
  geometry.setAttribute("aExtraGroup", new THREE.BufferAttribute(extraGroups, 1));
  geometry.setAttribute("aMotionSpeed", new THREE.BufferAttribute(motionSpeeds, 1));
  geometry.setAttribute("aMotionPhase", new THREE.BufferAttribute(motionPhases, 1));
  geometry.setAttribute("aMotionAmplitude", new THREE.BufferAttribute(motionAmplitudes, 1));
  return geometry;
}

type LineArrays = {
  positions: number[];
  offsets: number[];
  seeds: number[];
  affected: number[];
  corePulls: number[];
  extraGroups: number[];
  motionSpeeds: number[];
  motionPhases: number[];
  motionAmplitudes: number[];
};

function createEmptyLineArrays(): LineArrays {
  return {
    positions: [],
    offsets: [],
    seeds: [],
    affected: [],
    corePulls: [],
    extraGroups: [],
    motionSpeeds: [],
    motionPhases: [],
    motionAmplitudes: [],
  };
}

function appendLine(
  target: LineArrays,
  edge: NetworkEdge,
  nodes: NetworkNode[]
) {
  const start = nodes[edge.a];
  const end = nodes[edge.b];
  const dissolving = edge.dissolveGroup >= 0;

  target.positions.push(
    start.position.x, start.position.y, start.position.z,
    end.position.x, end.position.y, end.position.z
  );

  const groupNode = dissolving
    ? start.dissolveGroup === edge.dissolveGroup
      ? start
      : end
    : null;

  const offset = groupNode?.dissolveOffset ?? 0;
  target.offsets.push(offset, offset);
  target.seeds.push(start.seed, end.seed);

  target.affected.push(
    dissolving && start.dissolveGroup === edge.dissolveGroup ? 1 : 0,
    dissolving && end.dissolveGroup === edge.dissolveGroup ? 1 : 0
  );

  target.corePulls.push(start.corePull, end.corePull);
  target.extraGroups.push(start.extraGroup, end.extraGroup);
  target.motionSpeeds.push(start.motionSpeed, end.motionSpeed);
  target.motionPhases.push(start.motionPhase, end.motionPhase);
  target.motionAmplitudes.push(start.motionAmplitude, end.motionAmplitude);
}

function makeLineGeometry(arrays: LineArrays): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(arrays.positions, 3));
  geometry.setAttribute("aOffset", new THREE.Float32BufferAttribute(arrays.offsets, 1));
  geometry.setAttribute("aSeed", new THREE.Float32BufferAttribute(arrays.seeds, 1));
  geometry.setAttribute("aAffected", new THREE.Float32BufferAttribute(arrays.affected, 1));
  geometry.setAttribute("aCorePull", new THREE.Float32BufferAttribute(arrays.corePulls, 1));
  geometry.setAttribute("aExtraGroup", new THREE.Float32BufferAttribute(arrays.extraGroups, 1));
  geometry.setAttribute("aMotionSpeed", new THREE.Float32BufferAttribute(arrays.motionSpeeds, 1));
  geometry.setAttribute("aMotionPhase", new THREE.Float32BufferAttribute(arrays.motionPhases, 1));
  geometry.setAttribute("aMotionAmplitude", new THREE.Float32BufferAttribute(arrays.motionAmplitudes, 1));
  return geometry;
}

/* =========================================================
   EMBER GEOMETRY
========================================================= */

function makeEmberGeometry(nodes: NetworkNode[]): THREE.BufferGeometry {
  const groupMembers: number[][] = Array.from(
    { length: DISSOLVE_GROUP_COUNT },
    () => []
  );

  nodes.forEach((node, index) => {
    if (node.dissolveGroup >= 0) groupMembers[node.dissolveGroup].push(index);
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
      const selected = Math.floor(seeded(seed) * members.length);
      const node = nodes[members[selected]];
      const radial = node.position.clone().normalize();

      const randomDirection = new THREE.Vector3(
        seeded(seed + 1) - 0.5,
        seeded(seed + 2) * 0.5,
        seeded(seed + 3) - 0.5
      ).normalize();

      const velocity = radial
        .multiplyScalar(0.42 + seeded(seed + 4) * 0.55)
        .add(randomDirection.multiplyScalar(0.16 + seeded(seed + 9) * 0.28));

      const colorSeed = seeded(seed + 5);
      const color = colorSeed > 0.84
        ? HDR_PALE
        : colorSeed > 0.62
          ? HDR_RED
          : HDR_AMBER;

      positions.push(node.position.x, node.position.y, node.position.z);
      velocities.push(velocity.x, velocity.y, velocity.z);
      colors.push(color.r, color.g, color.b);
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
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute("aVelocity", new THREE.Float32BufferAttribute(velocities, 3));
  geometry.setAttribute("aOffset", new THREE.Float32BufferAttribute(offsets, 1));
  geometry.setAttribute("aDelay", new THREE.Float32BufferAttribute(delays, 1));
  geometry.setAttribute("aSize", new THREE.Float32BufferAttribute(sizes, 1));
  geometry.setAttribute("aSeed", new THREE.Float32BufferAttribute(seeds, 1));
  geometry.setAttribute("aMotionSpeed", new THREE.Float32BufferAttribute(motionSpeeds, 1));
  geometry.setAttribute("aMotionPhase", new THREE.Float32BufferAttribute(motionPhases, 1));
  geometry.setAttribute("aMotionAmplitude", new THREE.Float32BufferAttribute(motionAmplitudes, 1));
  return geometry;
}

/* =========================================================
   NETWORK GENERATION
========================================================= */

function createNetwork(): NetworkData {
  const perLayer = Math.floor(NODE_COUNT / 4);
  const layerConfig = [
    { count: perLayer, radius: 0.86, phase: 0.00 },
    { count: perLayer, radius: 1.24, phase: 0.31 },
    { count: perLayer, radius: 1.62, phase: 0.67 },
    { count: NODE_COUNT - perLayer * 3, radius: 1.98, phase: 1.03 },
  ];

  const nodes: NetworkNode[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  layerConfig.forEach((config, layer) => {
    for (let i = 0; i < config.count; i++) {
      const y = 1 - ((i + 0.5) / config.count) * 2;
      const ringRadius = Math.sqrt(Math.max(0, 1 - y * y));
      const angle = goldenAngle * i + config.phase;

      const direction = new THREE.Vector3(
        Math.cos(angle) * ringRadius,
        y,
        Math.sin(angle) * ringRadius
      );

      direction.applyAxisAngle(new THREE.Vector3(0, 1, 0), layer * 0.23);
      direction.applyAxisAngle(new THREE.Vector3(1, 0, 0), layer * -0.14);
      direction.applyAxisAngle(new THREE.Vector3(0, 0, 1), layer * 0.09);

      const radialVariation = (seeded(i + layer * 211) - 0.5) * 0.105;
      direction.multiplyScalar(config.radius + radialVariation);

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

      if (layerDistance === 0) localCandidates.push(candidate);
      else if (layerDistance === 1) adjacentCandidates.push(candidate);
      else crossCandidates.push(candidate);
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
      edges.push({ a: candidate.a, b: candidate.b, dissolveGroup: -1 });
      added++;
    }
  };

  appendCandidates(localCandidates, Math.floor(EDGE_COUNT * 0.55));
  appendCandidates(adjacentCandidates, Math.floor(EDGE_COUNT * 0.38));
  appendCandidates(crossCandidates, Math.floor(EDGE_COUNT * 0.07));

  if (edges.length < EDGE_COUNT) {
    const remaining = [...localCandidates, ...adjacentCandidates, ...crossCandidates].sort(
      (a, b) => a.score - b.score
    );
    appendCandidates(remaining, EDGE_COUNT - edges.length);
  }

  assignRandomNodeMotion(nodes);
  assignDissolveGroups(nodes, edges);

  const stableNodeIndices: number[] = [];
  const dissolvingNodeIndices: number[] = [];

  nodes.forEach((node, index) => {
    if (node.dissolveGroup >= 0) dissolvingNodeIndices.push(index);
    else stableNodeIndices.push(index);
  });

  const nodeGeometry = makeNodeGeometry(nodes, stableNodeIndices);
  const dissolvingNodeGeometry = makeNodeGeometry(nodes, dissolvingNodeIndices);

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

  edges.forEach((edge, index) => {
    const layerDistance = Math.abs(nodes[edge.a].layer - nodes[edge.b].layer);
    const dissolving = edge.dissolveGroup >= 0;
    const target = dissolving ? dissolvingLines : stableLines;

    appendLine(target.base, edge, nodes);

    if (layerDistance > 0 || index % 2 === 0 || index % 5 === 0) {
      appendLine(target.signal, edge, nodes);
    }

    if (index % 19 === 0 || (layerDistance >= 2 && index % 7 === 0)) {
      appendLine(target.hot, edge, nodes);
    }
  });

  const flowEdges = edges.filter((edge) => edge.dissolveGroup < 0);

  return {
    nodes,
    edges,
    flowEdges,
    nodeGeometry,
    dissolvingNodeGeometry,
    baseLines: makeLineGeometry(stableLines.base),
    signalLines: makeLineGeometry(stableLines.signal),
    hotLines: makeLineGeometry(stableLines.hot),
    dissolvingBaseLines: makeLineGeometry(dissolvingLines.base),
    dissolvingSignalLines: makeLineGeometry(dissolvingLines.signal),
    dissolvingHotLines: makeLineGeometry(dissolvingLines.hot),
    emberGeometry: makeEmberGeometry(nodes),
  };
}

/* =========================================================
   GRAPH MATERIALS
========================================================= */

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

function GraphLineMaterial({
  color,
  opacity,
  dissolving,
}: GraphLineMaterialProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  useEffect(() => {
  return () => {
    materialRef.current?.dispose();
  };
}, []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: color.clone() },
      uOpacity: { value: opacity },
      uDissolving: { value: dissolving ? 1 : 0 },
      uCoreTarget: { value: CORE_TARGET.clone() },
      uCorePullStrength: { value: CORE_PULL_STRENGTH },
      uCorePullSpeed: { value: CORE_PULL_SPEED },
    }),
    [color, opacity, dissolving]
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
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
    />
  );
  
}

function GraphNodeMaterial({
  size,
  opacity,
  dissolving,
}: GraphNodeMaterialProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  useEffect(() => {
  return () => {
    materialRef.current?.dispose();
  };
}, []);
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
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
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
  useEffect(() => {
  return () => {
    materialRef.current?.dispose();
  };
}, []);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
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
   BACKGROUND AURA
========================================================= */

function CoreAura({
  position,
  scale,
}: {
  position: [number, number, number];
  scale: number;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => new THREE.PlaneGeometry(13.8, 7.8), []);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  useEffect(() => {
    return () => {
      materialRef.current?.dispose();
      geometry.dispose();
    };
  }, [geometry]);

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

/* =========================================================
   BACKGROUND PARTICLES
========================================================= */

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

/* =========================================================
   ANIMATED SIGNALS — UNIFIED SINGLE-BUFFER FLOW
========================================================= */

function computeAnimatedNodeBuffer(
  nodes: NetworkNode[],
  elapsed: number,
  outBuffer: Float32Array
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

    const radialMotion =
      (Math.sin(elapsed * node.motionSpeed + node.motionPhase) +
        0.35 * Math.sin(elapsed * node.motionSpeed * 0.47 + node.motionPhase * 1.7)) *
      node.motionAmplitude;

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

type UnifiedFlowProps = {
  network: NetworkData;
  totalCount: number;
  highlightCount: number;
};

function UnifiedParticleFlow({
  network,
  totalCount,
  highlightCount,
}: UnifiedFlowProps) {
  const {
    geometry,
    edgeIndices,
    phases,
    speeds,
    reverseFlags,
    posAttr,
    nodePositions,
  } = useMemo(() => {
    const edgeLen = network.flowEdges.length;
    const bounded = Math.min(
      Math.max(0, Math.floor(totalCount)),
      MAX_FLOW_PARTICLES
    );
    const validCount = edgeLen > 0 ? Math.min(bounded, edgeLen * 4) : 0;

    const positions = new Float32Array(validCount * 3);
    const colors = new Float32Array(validCount * 3);
    const posAttr = new THREE.BufferAttribute(positions, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);

    const edgeIndices = new Uint32Array(validCount);
    const phases = new Float32Array(validCount);
    const speeds = new Float32Array(validCount);
    const reverseFlags = new Uint8Array(validCount);

    const highlightStart = Math.max(0, validCount - highlightCount);

    for (let i = 0; i < validCount; i++) {
      const isHighlight = i >= highlightStart;
      const speedMin = isHighlight ? 0.055 : 0.035;
      const speedMax = isHighlight ? 0.15 : 0.12;
      const col = isHighlight ? HDR_PALE : HDR_AMBER;

      edgeIndices[i] =
        (i * 37 + Math.floor(seeded(i + validCount) * edgeLen)) % edgeLen;
      phases[i] = seeded(i + validCount * 3);
      speeds[i] = speedMin + seeded(i + validCount * 11) * (speedMax - speedMin);
      reverseFlags[i] = i % 2 === 0 ? 1 : 0;

      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", posAttr);
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geom.setDrawRange(0, validCount);

    return {
      geometry: geom,
      edgeIndices,
      phases,
      speeds,
      reverseFlags,
      posAttr,
      nodePositions: new Float32Array(network.nodes.length * 3),
    };
  }, [network, totalCount, highlightCount]);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        vertexColors: true,
        size: 0.03,
        transparent: true,
        opacity: 0.95,
        sizeAttenuation: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    []
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    if (edgeIndices.length === 0 || network.flowEdges.length === 0) return;

    const elapsed = state.clock.elapsedTime;
    computeAnimatedNodeBuffer(network.nodes, elapsed, nodePositions);

    const out = posAttr.array as Float32Array;
    for (let i = 0; i < edgeIndices.length; i++) {
      const edge = network.flowEdges[edgeIndices[i]];
      const o = i * 3;
      if (!edge) {
        out[o] = 0;
        out[o + 1] = 0;
        out[o + 2] = 0;
        continue;
      }

      const ia = edge.a * 3;
      const ib = edge.b * 3;
      let progress = (phases[i] + elapsed * speeds[i]) % 1;
      if (progress < 0) progress += 1;
      if (reverseFlags[i] === 1) progress = 1 - progress;

      out[o] =
        nodePositions[ia] +
        (nodePositions[ib] - nodePositions[ia]) * progress;
      out[o + 1] =
        nodePositions[ia + 1] +
        (nodePositions[ib + 1] - nodePositions[ia + 1]) * progress;
      out[o + 2] =
        nodePositions[ia + 2] +
        (nodePositions[ib + 2] - nodePositions[ia + 2]) * progress;
    }

    posAttr.needsUpdate = true;
  });

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

/* =========================================================
   NETWORK FIELD
========================================================= */

function NetworkField() {
  const network = useMemo(() => createNetwork(), []);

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

      <UnifiedParticleFlow
        network={network}
        totalCount={safeParticleCount}
        highlightCount={highlightCount}
      />
    </>
  );
}

/* =========================================================
   ENERGY CORE — DEFORMING LUMINOUS SPHERE
========================================================= */

function EnergyCore() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
  return () => {
    materialRef.current?.dispose();
  };
}, []);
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

      <pointLight color={PALETTE.amber} intensity={3.4} distance={3.4} />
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

function CoreStructure() {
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
      <CoreAura position={basePosition} scale={baseScale} />
      <group ref={structureRef}>
        <BackgroundField />
        <SphericalLattice />
        <NetworkField />
        <EnergyCore />
      </group>
    </>
  );
}
/* =========================================================
   FRAME RATE LIMITER — MAX 60 FPS + IDLE PAUSE
========================================================= */



function FrameRateLimiter() {
  const advanceFrame = useThree((state) => state.advance);
  const gl = useThree((state) => state.gl);
  

  useEffect(() => {
    let contextLost = false;
    let isIdle = false;
    let isRendering = false;
    let isHidden = document.hidden;
    let animationFrameId: number | null = null;
    let idleTimerId: number | null = null;
    let restoreTimerId: number | null = null;
    let lastFrameTime = 0;

    const clearIdleTimer = () => {
      if (idleTimerId !== null) {
        window.clearTimeout(idleTimerId);
        idleTimerId = null;
      }
    };

    const clearRestoreTimer = () => {
      if (restoreTimerId !== null) {
        window.clearTimeout(restoreTimerId);
        restoreTimerId = null;
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const startLoop = () => {
      if (
        animationFrameId === null &&
        !contextLost &&
        !isHidden &&
        !isIdle
      ) {
        lastFrameTime = performance.now();
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    const tick = (timestamp: number) => {
      animationFrameId = null;

      if (contextLost || isHidden || isIdle || isRendering) return;

      const elapsed = timestamp - lastFrameTime;

      if (elapsed >= FRAME_INTERVAL) {
        lastFrameTime =
          elapsed > 1000 ? timestamp : timestamp - (elapsed % FRAME_INTERVAL);

        isRendering = true;
        try {
          advanceFrame(timestamp / 1000);
        } finally {
          isRendering = false;
        }
      }

      if (!contextLost && !isHidden && !isIdle) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    const scheduleIdleTimer = () => {
      clearIdleTimer();
      idleTimerId = window.setTimeout(() => {
        isIdle = true;
        stopLoop();
      }, IDLE_TIMEOUT_MS);
    };

    const handleActivity = () => {
      const wasIdle = isIdle;
      isIdle = false;
      scheduleIdleTimer();

      if (wasIdle && !contextLost && !isHidden) {
        startLoop();
      }
    };

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (isHidden) {
        stopLoop();
      } else {
        scheduleIdleTimer();
        startLoop();
      }
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      clearRestoreTimer();
      contextLost = true;
      stopLoop();
    };

    const handleContextRestored = () => {
      clearRestoreTimer();
      restoreTimerId = window.setTimeout(() => {
        contextLost = false;
        scheduleIdleTimer();
        startLoop();
      }, CONTEXT_RESTORE_COOLDOWN_MS);
    };

    const canvas = gl.domElement;
    document.addEventListener("visibilitychange", handleVisibilityChange);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    window.addEventListener("pointermove", handleActivity, { passive: true });
    window.addEventListener("keydown", handleActivity);
    window.addEventListener("scroll", handleActivity, { passive: true });
    window.addEventListener("touchstart", handleActivity, { passive: true });

    scheduleIdleTimer();
    startLoop();

    return () => {
      stopLoop();
      clearIdleTimer();
      clearRestoreTimer();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      window.removeEventListener("pointermove", handleActivity);
      window.removeEventListener("keydown", handleActivity);
      window.removeEventListener("scroll", handleActivity);
      window.removeEventListener("touchstart", handleActivity);
    };
  }, [advanceFrame, gl]);

  return null;
}

/* =========================================================
   SCENE
========================================================= */

export default function Scene() {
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
      <FrameRateLimiter />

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