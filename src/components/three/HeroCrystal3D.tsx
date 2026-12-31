import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  cancelFrameHandle,
  createContactShadowTexture,
  createStudioEnvironment,
  detectSoftwareGl,
  scheduleAfterDraw,
  type FrameHandle,
} from './glUtils';

interface HeroCrystal3DProps {
  isDark: boolean;
}

const _mouseTarget = new THREE.Vector2();
const _mouseCurrent = new THREE.Vector2();
const _dummy = new THREE.Object3D();

export function HeroCrystal3D({ isDark }: HeroCrystal3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isDarkRef.current ? 0x0f131c : 0xefebe2);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 80);
    camera.position.set(0, 0.85, 9.2);
    camera.lookAt(0, -0.1, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const envTexture = createStudioEnvironment(renderer);
    scene.environment = envTexture;

    const hemi = new THREE.HemisphereLight(
      isDarkRef.current ? 0xcad8ff : 0xffffff,
      isDarkRef.current ? 0x1a150e : 0xd0c6b3,
      1.1,
    );
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffe1b5, 2.3);
    key.position.set(5, 6, 6);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x3b82f6, 1.35);
    rim.position.set(-5, 2, -5);
    scene.add(rim);

    // Contact shadow plane grounded under sculpture
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(4.4, 4.4);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: isDarkRef.current ? 0.55 : 0.34,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.1;
    scene.add(shadowPlane);

    // Composite 6-part engineering sculpture
    const assembly = new THREE.Group();
    scene.add(assembly);

    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xdab055,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 0.65,
    });

    const steelMat = new THREE.MeshStandardMaterial({
      color: isDarkRef.current ? 0x8fa0bb : 0x3b4456,
      metalness: 0.85,
      roughness: 0.44,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: isDarkRef.current ? 0x7ea8ff : 0x2563eb,
      metalness: 0.05,
      roughness: 0.1,
      transmission: isSoftwareGl ? 0 : 0.82,
      transparent: true,
      opacity: isSoftwareGl ? 0.45 : 1,
      ior: 1.56,
      thickness: 1.1,
      clearcoat: 1.0,
    });

    // Core faceted dodecahedron
    const coreGeo = new THREE.DodecahedronGeometry(0.95, 0);
    const core = new THREE.Mesh(coreGeo, glassMat);
    assembly.add(core);

    // Inner bright metallic octahedron heart
    const heartGeo = new THREE.OctahedronGeometry(0.45, 0);
    const heart = new THREE.Mesh(heartGeo, goldMat);
    assembly.add(heart);

    // Orbital ring 1 (gold)
    const ring1Geo = new THREE.TorusGeometry(1.75, 0.036, 16, 72);
    const ring1 = new THREE.Mesh(ring1Geo, goldMat);
    ring1.rotation.x = Math.PI * 0.42;
    assembly.add(ring1);

    // Orbital ring 2 (steel)
    const ring2Geo = new THREE.TorusGeometry(2.15, 0.025, 16, 80);
    const ring2 = new THREE.Mesh(ring2Geo, steelMat);
    ring2.rotation.y = Math.PI * 0.3;
    ring2.rotation.x = -Math.PI * 0.25;
    assembly.add(ring2);

    // Instanced satellite data nodes around orbital shells (28 nodes)
    const nodeGeo = new THREE.OctahedronGeometry(0.065, 0);
    const nodes = new THREE.InstancedMesh(nodeGeo, goldMat, 28);
    const nodeAngles: Array<{ r: number; theta: number; y: number }> = [];
    for (let i = 0; i < 28; i++) {
      const r = i % 2 === 0 ? 1.75 : 2.15;
      const theta = (i / 28) * Math.PI * 2;
      const y = (i % 5 - 2) * 0.28;
      nodeAngles.push({ r, theta, y });
      _dummy.position.set(Math.cos(theta) * r, y, Math.sin(theta) * r);
      _dummy.scale.setScalar(i % 3 === 0 ? 1.25 : 0.85);
      _dummy.updateMatrix();
      nodes.setMatrixAt(i, _dummy.matrix);
    }
    nodes.instanceMatrix.needsUpdate = true;
    nodes.computeBoundingSphere();
    assembly.add(nodes);

    // Surrounding delicate wireframe cube-octa frame
    const wireGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const wireEdges = new THREE.EdgesGeometry(wireGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: isDarkRef.current ? 0xe5b95c : 0x9a6b16,
      transparent: true,
      opacity: 0.45,
    });
    const wireFrame = new THREE.LineSegments(wireEdges, wireMat);
    assembly.add(wireFrame);

    // Ambient subtle motes around the crystal
    const moteCount = 120;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 6.5;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 4.8;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: isDarkRef.current ? 0xf5d484 : 0x9a6b16,
      size: 0.045,
      transparent: true,
      opacity: 0.72,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      _mouseTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      _mouseTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      const nextW = container.clientWidth || 320;
      const nextH = container.clientHeight || 320;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    });
    resizeObserver.observe(container);

    const handle: FrameHandle = { id: 0, isTimeout: false, disposed: false };
    const startTime = performance.now();
    let lastTime = startTime;

    const syncTheme = () => {
      const dark = isDarkRef.current;
      (scene.background as THREE.Color).setHex(dark ? 0x0f131c : 0xefebe2);
      hemi.color.setHex(dark ? 0xcad8ff : 0xffffff);
      hemi.groundColor.setHex(dark ? 0x1a150e : 0xd0c6b3);
      steelMat.color.setHex(dark ? 0x8fa0bb : 0x3b4456);
      glassMat.color.setHex(dark ? 0x7ea8ff : 0x2563eb);
      wireMat.color.setHex(dark ? 0xe5b95c : 0x9a6b16);
      moteMat.color.setHex(dark ? 0xf5d484 : 0x9a6b16);
      shadowMat.opacity = dark ? 0.55 : 0.34;
    };

    const tick = () => {
      if (handle.disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = (now - startTime) / 1000;

      syncTheme();

      _mouseCurrent.x = THREE.MathUtils.damp(_mouseCurrent.x, _mouseTarget.x, 3.8, dt);
      _mouseCurrent.y = THREE.MathUtils.damp(_mouseCurrent.y, _mouseTarget.y, 3.8, dt);

      if (!prefersReduced) {
        assembly.rotation.y = t * 0.22 + _mouseCurrent.x * 0.45;
        assembly.rotation.x = _mouseCurrent.y * 0.24;
        assembly.position.y = Math.sin(t * 1.1) * 0.1;

        core.rotation.y = t * 0.35;
        heart.rotation.y = -t * 0.72;
        heart.rotation.x = t * 0.35;
        ring1.rotation.z = t * 0.3;
        ring2.rotation.z = -t * 0.24;
        wireFrame.rotation.x = t * 0.16;
        motes.rotation.y = -t * 0.06;
      }

      renderer.render(scene, camera);
      if (prefersReduced) return;

      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, handle, tick);
      } else {
        handle.isTimeout = false;
        handle.id = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      cancelFrameHandle(handle);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      shadowGeo.dispose();
      shadowTex.dispose();
      shadowMat.dispose();
      coreGeo.dispose();
      heartGeo.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      nodeGeo.dispose();
      wireGeo.dispose();
      wireEdges.dispose();
      moteGeo.dispose();
      goldMat.dispose();
      steelMat.dispose();
      glassMat.dispose();
      wireMat.dispose();
      moteMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="relative w-full h-[360px] sm:h-[420px] lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-[#DFD8C6] dark:border-white/12 bg-[#EFEBE2] dark:bg-[#0D121D] shadow-[0_18px_46px_-22px_rgba(154,107,22,0.22)] dark:shadow-[0_24px_60px_-24px_rgba(79,136,255,0.28)]"
      aria-label="Interactive 3D architectural crystal sculpture"
      data-testid="hero-3d-viewport"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_30%_25%,rgba(229,185,92,0.14)_0%,transparent_48%),radial-gradient(circle_at_75%_75%,rgba(59,130,246,0.12)_0%,transparent_50%)]"
      />
      <div ref={mountRef} className="w-full h-full" />
      <div className="pointer-events-none absolute z-10 bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#5A6070] dark:text-[#A8B4CA]">
        <span>Interactive 3D lattice</span>
        <span className="font-mono tabular-nums">Move pointer to tilt</span>
      </div>
    </div>
  );
}
