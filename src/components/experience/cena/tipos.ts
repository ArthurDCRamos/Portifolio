import type * as THREE from "three";

export type NoRede = {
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

export type ConexaoRede = {
  a: number;
  b: number;
  dissolveGroup: number;
};

export type DadosRede = {
  nodes: NoRede[];
  edges: ConexaoRede[];
  flowEdges: ConexaoRede[];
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
