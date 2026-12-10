import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeHeroCanvasProps {
  onWebGLUnavailable: () => void;
}

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(255, 185, 195, 0.75)');
    grad.addColorStop(0.7, 'rgba(212, 25, 60, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createErythrocyteGeometry(): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI;
    const r = Math.sin(t) * 0.56;
    const profile =
      0.085 * Math.cos(t) + 0.145 * Math.sin(t) * Math.sin(t) * Math.cos(t);
    points.push(new THREE.Vector2(Math.max(0.001, r), profile));
  }
  const geom = new THREE.LatheGeometry(points, 36);
  geom.computeVertexNormals();
  return geom;
}

const ThreeHeroCanvas: React.FC<ThreeHeroCanvasProps> = ({ onWebGLUnavailable }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLUnavailable();
      return;
    }

    const width = container.clientWidth || 620;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 11.2);

    const ambient = new THREE.AmbientLight(0xffe7ea, 0.72);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0xff6b7a, 34, 24);
    keyLight.position.set(4.5, 4.2, 6.2);
    scene.add(keyLight);

    const bloodRim = new THREE.PointLight(0xd4193c, 28, 22);
    bloodRim.position.set(-5.2, -2.5, 4.5);
    scene.add(bloodRim);

    const aquaAccent = new THREE.PointLight(0x38e8d8, 16, 18);
    aquaAccent.position.set(0, 3.8, -2.5);
    scene.add(aquaAccent);

    const violetAccent = new THREE.PointLight(0xc084fc, 14, 18);
    violetAccent.position.set(2.5, -3.8, -2);
    scene.add(violetAccent);

    const bridgeGroup = new THREE.Group();
    bridgeGroup.rotation.z = -0.14;
    bridgeGroup.rotation.x = 0.16;
    scene.add(bridgeGroup);

    const numSamples = 140;
    const spanX = 9.2;
    const radius = 0.92;
    const turns = 2.8;
    const ptsA: THREE.Vector3[] = [];
    const ptsB: THREE.Vector3[] = [];

    const getBridgePoint = (t: number, phaseOffset: number) => {
      const x = (t - 0.5) * spanX;
      const archY = Math.sin(t * Math.PI) * 1.15 - 0.35;
      const angle = t * Math.PI * 2 * turns + phaseOffset;
      const y = archY + Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;
      return new THREE.Vector3(x, y, z);
    };

    for (let i = 0; i <= numSamples; i++) {
      const t = i / numSamples;
      ptsA.push(getBridgePoint(t, 0));
      ptsB.push(getBridgePoint(t, Math.PI));
    }

    const curveA = new THREE.CatmullRomCurve3(ptsA);
    const curveB = new THREE.CatmullRomCurve3(ptsB);
    const tubeGeoA = new THREE.TubeGeometry(curveA, 128, 0.085, 14, false);
    const tubeGeoB = new THREE.TubeGeometry(curveB, 128, 0.085, 14, false);

    const matStrandA = new THREE.MeshStandardMaterial({
      color: 0xd4193c,
      emissive: 0x8f001a,
      emissiveIntensity: 0.75,
      roughness: 0.25,
      metalness: 0.35,
    });
    const matStrandB = new THREE.MeshStandardMaterial({
      color: 0xff6b7a,
      emissive: 0x540012,
      emissiveIntensity: 0.55,
      roughness: 0.28,
      metalness: 0.32,
    });

    const meshA = new THREE.Mesh(tubeGeoA, matStrandA);
    const meshB = new THREE.Mesh(tubeGeoB, matStrandB);
    bridgeGroup.add(meshA, meshB);

    const rungGeo = new THREE.CylinderGeometry(0.025, 0.025, 1, 10);
    const nodeGeo = new THREE.SphereGeometry(0.115, 16, 16);
    const rungNodes: Array<{
      nodeA: THREE.Mesh;
      nodeB: THREE.Mesh;
      matA: THREE.MeshStandardMaterial;
      matB: THREE.MeshStandardMaterial;
      phase: number;
    }> = [];
    const rungMats: THREE.MeshStandardMaterial[] = [];

    const rungCount = 26;
    const upVec = new THREE.Vector3(0, 1, 0);

    for (let i = 1; i < rungCount; i++) {
      const t = i / rungCount;
      const pA = getBridgePoint(t, 0);
      const pB = getBridgePoint(t, Math.PI);
      const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);
      const dir = new THREE.Vector3().subVectors(pB, pA);
      const len = dir.length();

      const isAqua = i % 3 === 0;
      const isViolet = i % 3 === 1;
      const rungColor = isAqua ? 0x38e8d8 : isViolet ? 0xc084fc : 0xff6b7a;

      const rungMat = new THREE.MeshStandardMaterial({
        color: rungColor,
        emissive: rungColor,
        emissiveIntensity: 0.38,
        roughness: 0.35,
        transparent: true,
        opacity: 0.78,
      });
      rungMats.push(rungMat);

      const rungMesh = new THREE.Mesh(rungGeo, rungMat);
      rungMesh.position.copy(mid);
      rungMesh.scale.set(1, len, 1);
      rungMesh.quaternion.setFromUnitVectors(upVec, dir.clone().normalize());
      bridgeGroup.add(rungMesh);

      const matNodeA = new THREE.MeshStandardMaterial({
        color: isAqua ? 0x38e8d8 : 0xff6b7a,
        emissive: isAqua ? 0x38e8d8 : 0xd4193c,
        emissiveIntensity: 0.85,
        roughness: 0.2,
      });
      const matNodeB = new THREE.MeshStandardMaterial({
        color: isViolet ? 0xc084fc : 0xffe7ea,
        emissive: isViolet ? 0xc084fc : 0xff6b7a,
        emissiveIntensity: 0.8,
        roughness: 0.2,
      });

      const nodeA = new THREE.Mesh(nodeGeo, matNodeA);
      nodeA.position.copy(pA);
      const nodeB = new THREE.Mesh(nodeGeo, matNodeB);
      nodeB.position.copy(pB);
      bridgeGroup.add(nodeA, nodeB);

      rungNodes.push({
        nodeA,
        nodeB,
        matA: matNodeA,
        matB: matNodeB,
        phase: t * Math.PI * 4,
      });
    }

    const rbcGeometry = createErythrocyteGeometry();
    const rbcMaterials = [
      new THREE.MeshPhysicalMaterial({
        color: 0xd4193c,
        emissive: 0x540012,
        emissiveIntensity: 0.45,
        roughness: 0.28,
        metalness: 0.1,
        clearcoat: 0.6,
        clearcoatRoughness: 0.22,
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0x8f001a,
        emissive: 0x2b010b,
        emissiveIntensity: 0.35,
        roughness: 0.34,
        metalness: 0.12,
        clearcoat: 0.5,
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0xff4764,
        emissive: 0x8f001a,
        emissiveIntensity: 0.5,
        roughness: 0.25,
        metalness: 0.08,
        clearcoat: 0.65,
      }),
    ];

    interface FloatingCell {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      depthFactor: number;
      speed: number;
      phase: number;
      spin: THREE.Vector3;
    }

    const cells: FloatingCell[] = [];
    const cellConfigs = [
      { pos: [-3.9, 1.9, 1.5], scale: 0.92, depth: 1.0, mat: 0 },
      { pos: [-2.1, -1.6, 2.1], scale: 0.78, depth: 1.25, mat: 2 },
      { pos: [0.3, 2.25, -0.4], scale: 0.84, depth: 0.85, mat: 0 },
      { pos: [2.4, -1.8, 1.7], scale: 0.96, depth: 1.15, mat: 1 },
      { pos: [4.1, 1.65, 0.8], scale: 0.86, depth: 0.95, mat: 2 },
      { pos: [-4.6, -0.4, -1.9], scale: 0.66, depth: 0.45, mat: 1 },
      { pos: [4.7, -0.5, -2.1], scale: 0.7, depth: 0.42, mat: 1 },
      { pos: [-0.9, -2.35, -1.5], scale: 0.68, depth: 0.5, mat: 0 },
      { pos: [1.8, 1.9, -2.4], scale: 0.62, depth: 0.38, mat: 1 },
      { pos: [0.0, 0.2, 2.7], scale: 0.58, depth: 1.4, mat: 2 },
      { pos: [-3.1, 0.7, 2.5], scale: 0.52, depth: 1.35, mat: 0 },
      { pos: [3.3, 0.6, 2.3], scale: 0.54, depth: 1.3, mat: 2 },
    ];

    cellConfigs.forEach((cfg, idx) => {
      const mesh = new THREE.Mesh(rbcGeometry, rbcMaterials[cfg.mat]);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      mesh.scale.setScalar(cfg.scale);
      mesh.rotation.set(idx * 0.7, idx * 1.1, idx * 0.4);
      scene.add(mesh);
      cells.push({
        mesh,
        basePos: new THREE.Vector3(cfg.pos[0], cfg.pos[1], cfg.pos[2]),
        depthFactor: cfg.depth,
        speed: 0.55 + (idx % 4) * 0.16,
        phase: idx * 0.9,
        spin: new THREE.Vector3(
          0.004 + (idx % 3) * 0.002,
          0.006 + (idx % 2) * 0.002,
          0.003
        ),
      });
    });

    const particleCount = 150;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const paletteColors = [
      new THREE.Color(0xff6b7a),
      new THREE.Color(0xd4193c),
      new THREE.Color(0x38e8d8),
      new THREE.Color(0xc084fc),
    ];

    for (let i = 0; i < particleCount; i++) {
      const t = i / particleCount;
      const anchor = getBridgePoint(t, i % 2 === 0 ? 0 : Math.PI);
      positions[i * 3] = anchor.x + (Math.random() - 0.5) * 1.6;
      positions[i * 3 + 1] = anchor.y + (Math.random() - 0.5) * 2.2;
      positions[i * 3 + 2] = anchor.z + (Math.random() - 0.5) * 2.0;

      const c = paletteColors[i % paletteColors.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const spriteTex = createGlowSpriteTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.24,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bridgeParticles = new THREE.Points(particleGeo, particleMat);
    bridgeGroup.add(bridgeParticles);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 620;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || !renderer) return;

      const t = clock.getElapsedTime();
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.055;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.055;

      bridgeGroup.rotation.y = Math.sin(t * 0.28) * 0.22 + smoothMouseX * 0.25;
      bridgeGroup.rotation.x = 0.16 + Math.cos(t * 0.35) * 0.06 - smoothMouseY * 0.16;
      bridgeGroup.position.y = Math.sin(t * 0.75) * 0.14;

      for (const rn of rungNodes) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.8 - rn.phase);
        const s = 0.85 + pulse * 0.52;
        rn.nodeA.scale.setScalar(s);
        rn.nodeB.scale.setScalar(1.3 - pulse * 0.35);
        rn.matA.emissiveIntensity = 0.45 + pulse * 1.1;
        rn.matB.emissiveIntensity = 0.4 + (1 - pulse) * 0.95;
      }

      for (const cell of cells) {
        const floatY = Math.sin(t * cell.speed + cell.phase) * 0.28;
        const floatX = Math.cos(t * cell.speed * 0.7 + cell.phase) * 0.16;
        cell.mesh.position.x =
          cell.basePos.x + floatX + smoothMouseX * 0.55 * cell.depthFactor;
        cell.mesh.position.y =
          cell.basePos.y + floatY + smoothMouseY * 0.42 * cell.depthFactor;
        cell.mesh.rotation.x += cell.spin.x;
        cell.mesh.rotation.y += cell.spin.y;
        cell.mesh.rotation.z += cell.spin.z;
      }

      bridgeParticles.rotation.x = t * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      tubeGeoA.dispose();
      tubeGeoB.dispose();
      matStrandA.dispose();
      matStrandB.dispose();
      rungGeo.dispose();
      nodeGeo.dispose();
      rungMats.forEach((m) => m.dispose());
      rungNodes.forEach((rn) => {
        rn.matA.dispose();
        rn.matB.dispose();
      });
      rbcGeometry.dispose();
      rbcMaterials.forEach((m) => m.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      spriteTex.dispose();

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [onWebGLUnavailable]);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[490px]"
      role="img"
      aria-label="Interactive 3D DNA double helix intertwined with floating red blood cells forming a glowing bridge"
    />
  );
};

export default ThreeHeroCanvas;
