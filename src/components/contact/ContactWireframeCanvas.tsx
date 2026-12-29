"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 91.3458) * 47453.5453;
  return x - Math.floor(x);
}

type BuildingSpec = {
  x: number;
  z: number;
  w: number;
  d: number;
  targetH: number;
  delay: number;
  isCore: boolean;
  isBeacon: boolean;
};

export default function ContactWireframeCanvas() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const scene = new THREE.Scene();
    // Fog mais leve para não esconder o chão nem os prédios do fundo
    scene.fog = new THREE.FogExp2(0x05070a, 0.022);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 180);
    // Câmera mais alta para mostrar bem o chão e a malha urbana
    camera.position.set(16, 17.5, 17.5);
    camera.lookAt(0, 1.4, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const cityGroup = new THREE.Group();
    cityGroup.position.set(0.5, -1.6, 0);
    scene.add(cityGroup);

    // 1. CHÃO VISÍVEL (plano escuro sutil + grade técnica)
    const groundGeo = new THREE.PlaneGeometry(42, 42);
    const groundMat = new THREE.MeshBasicMaterial({
      color: 0x070c12,
      transparent: true,
      opacity: 0.92,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    cityGroup.add(ground);

    const gridMain = new THREE.GridHelper(40, 40, 0x3b6f94, 0x182736);
    const gridMats = Array.isArray(gridMain.material) ? gridMain.material : [gridMain.material];
    gridMats.forEach((mat, idx) => {
      mat.transparent = true;
      mat.opacity = idx === 0 ? 0.55 : 0.34;
    });
    gridMain.position.y = 0.01;
    cityGroup.add(gridMain);

    // 2. GERAÇÃO DA CIDADE (núcleo central mais claro + alturas randomizadas)
    const gridSpan = 13;
    const spacing = 1.08;
    const outerBuildings: BuildingSpec[] = [];
    const coreBuildings: BuildingSpec[] = [];

    let seed = 17;
    for (let gx = -gridSpan; gx <= gridSpan; gx++) {
      for (let gz = -gridSpan; gz <= gridSpan; gz++) {
        // Avenidas abertas para destacar o chão
        if (Math.abs(gx) % 6 === 0 || Math.abs(gz) % 6 === 0) continue;

        const dist = Math.hypot(gx, gz);
        const r1 = seededRandom(seed++);
        const r2 = seededRandom(seed++);
        const r3 = seededRandom(seed++);

        // Remove alguns lotes nas bordas para criar quarteirões irregulares
        if (dist > 8.5 && r1 > 0.42) continue;
        if (dist > 5.0 && dist <= 8.5 && r1 > 0.72) continue;

        // Conjunto central destacado (torres mais altas + cor clara)
        const isCore =
          (Math.abs(gx) <= 2 && Math.abs(gz) <= 2) ||
          (dist < 3.4 && r2 > 0.48);

        const targetH = isCore
          ? 3.2 + Math.pow(r3, 0.85) * 9.5 // núcleo alto e variado
          : 0.55 + Math.pow(r3, 1.35) * 5.2; // periferia bem randomizada

        const spec: BuildingSpec = {
          x: gx * spacing,
          z: gz * spacing,
          w: isCore ? 0.62 + r1 * 0.28 : 0.48 + r1 * 0.36,
          d: isCore ? 0.62 + r2 * 0.28 : 0.48 + r2 * 0.36,
          targetH,
          delay: Math.min(0.45, dist * 0.032),
          isCore,
          isBeacon: r1 > 0.88 || (isCore && r2 > 0.78),
        };

        if (isCore) {
          coreBuildings.push(spec);
        } else {
          outerBuildings.push(spec);
        }
      }
    }

    const boxGeo = new THREE.BoxGeometry(1, 1, 1);

    // Malha externa (mais escura para dar contraste ao centro)
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x0f1a24,
      transparent: true,
      opacity: 0.82,
    });
    const outerMesh = new THREE.InstancedMesh(boxGeo, outerMat, outerBuildings.length);
    cityGroup.add(outerMesh);

    // Conjunto central (cor mais clara, estilo destaque da referência)
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xcfe8f7,
      transparent: true,
      opacity: 0.72,
    });
    const coreMesh = new THREE.InstancedMesh(boxGeo, coreMat, coreBuildings.length);
    cityGroup.add(coreMesh);

    // Wireframe separado (externo azul-aço + núcleo branco/gelo forte)
    const edgeTemplate = new THREE.EdgesGeometry(boxGeo);
    const edgeAttr = edgeTemplate.getAttribute("position");

    const buildWire = (list: BuildingSpec[], color: number, opacity: number) => {
      const positions: number[] = [];
      list.forEach((b) => {
        for (let i = 0; i < edgeAttr.count; i++) {
          positions.push(
            edgeAttr.getX(i) * b.w + b.x,
            (edgeAttr.getY(i) + 0.5) * b.targetH,
            edgeAttr.getZ(i) * b.d + b.z
          );
        }
      });
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      return new THREE.LineSegments(geo, mat);
    };

    const outerWire = buildWire(outerBuildings, 0x6ea8c9, 0.34);
    const coreWire = buildWire(coreBuildings, 0xffffff, 0.78);
    cityGroup.add(outerWire, coreWire);
    edgeTemplate.dispose();

    // 3. Rotas luminosas no chão (âmbar + azul-claro)
    const makeRoute = (points: [number, number, number][], color: number, opacity: number) => {
      const geo = new THREE.BufferGeometry().setFromPoints(
        points.map(([x, y, z]) => new THREE.Vector3(x, y, z))
      );
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      return new THREE.Line(geo, mat);
    };

    const routeAmber1 = makeRoute(
      [
        [-18, 0.08, 6.48],
        [-6.48, 0.08, 6.48],
        [-6.48, 0.08, 0],
        [6.48, 0.08, 0],
        [6.48, 0.08, -6.48],
        [18, 0.08, -6.48],
      ],
      0xf5a623,
      0.9
    );
    const routeCyan1 = makeRoute(
      [
        [-18, 0.06, -6.48],
        [0, 0.06, -6.48],
        [0, 0.06, 6.48],
        [18, 0.06, 6.48],
      ],
      0x68c4ff,
      0.65
    );
    const routeCyan2 = makeRoute(
      [
        [-12.96, 0.06, -18],
        [-12.96, 0.06, 0],
        [12.96, 0.06, 0],
        [12.96, 0.06, 18],
      ],
      0x68c4ff,
      0.4
    );
    cityGroup.add(routeAmber1, routeCyan1, routeCyan2);

    // 4. Marcadores verticais / beacons acima dos prédios de destaque
    const beaconPositions: number[] = [];
    const beaconColors: number[] = [];
    const linePositions: number[] = [];

    [...coreBuildings, ...outerBuildings].forEach((b) => {
      if (!b.isBeacon) return;
      const topY = b.targetH + 0.35;
      beaconPositions.push(b.x, topY, b.z);
      const useAmber = b.isCore ? true : seededRandom(b.x * 7 + b.z * 11) > 0.45;
      beaconColors.push(
        useAmber ? 0.96 : 0.42,
        useAmber ? 0.65 : 0.82,
        useAmber ? 0.14 : 1.0
      );
      // Haste fina vertical de telemetria
      linePositions.push(b.x, b.targetH, b.z, b.x, b.targetH + 1.4, b.z);
    });

    const beaconGeo = new THREE.BufferGeometry();
    beaconGeo.setAttribute("position", new THREE.Float32BufferAttribute(beaconPositions, 3));
    beaconGeo.setAttribute("color", new THREE.Float32BufferAttribute(beaconColors, 3));
    const beaconMat = new THREE.PointsMaterial({
      size: 0.42,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
    });
    const beacons = new THREE.Points(beaconGeo, beaconMat);
    cityGroup.add(beacons);

    const stemGeo = new THREE.BufferGeometry();
    stemGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const stemMat = new THREE.LineBasicMaterial({
      color: 0xf5a623,
      transparent: true,
      opacity: 0.38,
    });
    const stems = new THREE.LineSegments(stemGeo, stemMat);
    cityGroup.add(stems);

    // 5. Crescimento inicial único (depois estabiliza)
    const dummy = new THREE.Object3D();
    const startTime = performance.now();
    const durationMs = 1400;
    let rafId = 0;

    const updateInstances = (
      mesh: THREE.InstancedMesh,
      list: BuildingSpec[],
      elapsed: number
    ) => {
      let pending = false;
      list.forEach((b, i) => {
        const localT = Math.max(0, Math.min(1, (elapsed - b.delay * 1000) / durationMs));
        const eased = 1 - Math.pow(1 - localT, 3);
        const h = Math.max(0.06, b.targetH * eased);
        if (localT < 1) pending = true;

        dummy.position.set(b.x, h * 0.5, b.z);
        dummy.scale.set(b.w, h, b.d);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      return pending;
    };

    const renderFrame = (now: number) => {
      const elapsed = now - startTime;
      const pendingOuter = updateInstances(outerMesh, outerBuildings, elapsed);
      const pendingCore = updateInstances(coreMesh, coreBuildings, elapsed);

      const globalT = Math.min(1, elapsed / (durationMs + 420));
      const wireScaleY = Math.max(0.04, 1 - Math.pow(1 - globalT, 3));
      outerWire.scale.set(1, wireScaleY, 1);
      coreWire.scale.set(1, wireScaleY, 1);
      beacons.scale.set(1, wireScaleY, 1);
      stems.scale.set(1, wireScaleY, 1);

      renderer.render(scene, camera);

      if (pendingOuter || pendingCore) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
      gridMain.geometry.dispose();
      gridMats.forEach((mat) => mat.dispose());
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      groundGeo.dispose();
      groundMat.dispose();
      boxGeo.dispose();
      outerMat.dispose();
      coreMat.dispose();
      outerWire.geometry.dispose();
      (outerWire.material as THREE.Material).dispose();
      coreWire.geometry.dispose();
      (coreWire.material as THREE.Material).dispose();
      routeAmber1.geometry.dispose();
      (routeAmber1.material as THREE.Material).dispose();
      routeCyan1.geometry.dispose();
      (routeCyan1.material as THREE.Material).dispose();
      routeCyan2.geometry.dispose();
      (routeCyan2.material as THREE.Material).dispose();
      beaconGeo.dispose();
      beaconMat.dispose();
      stemGeo.dispose();
      stemMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-95"
    />
  );
}