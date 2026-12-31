import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowRight, Menu, Moon, RotateCcw, Sun, X } from 'lucide-react';
import {
  INTRO_TECH_STACK,
  PROFILE,
  SECTION_LINKS,
  type TechToken,
} from '../../data/portfolioData';
import {
  cancelFrameHandle,
  createStudioEnvironment,
  detectSoftwareGl,
  scheduleAfterDraw,
  type FrameHandle,
} from './glUtils';

interface IntroGlitterStageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onEnter: (sectionId?: string) => void;
}

const _pointerTarget = new THREE.Vector2();
const _pointerCurrent = new THREE.Vector2();
const _dummy = new THREE.Object3D();

const GLITTER_VERTEX_SHADER = `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vTwinkle;
  varying vec3 vColor;

  void main() {
    vec3 pos = position;
    float drift = sin(uTime * aSpeed * 0.48 + aPhase) * 0.34;
    pos.y += drift;
    pos.x += cos(uTime * aSpeed * 0.32 + aPhase * 1.4) * 0.22;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float rawTwinkle = 0.5 + 0.5 * sin(uTime * aSpeed * 2.4 + aPhase * 6.2831);
    float sparkleSpike = pow(rawTwinkle, 3.6);
    vTwinkle = 0.32 + 0.68 * sparkleSpike;
    vColor = aColor;

    float basePoint = aSize * uPixelRatio * (162.0 / max(-mvPosition.z, 1.0));
    gl_PointSize = clamp(basePoint * (0.76 + 0.92 * sparkleSpike), 2.0, 58.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const GLITTER_FRAGMENT_SHADER = `
  uniform float uIsDark;
  varying float vTwinkle;
  varying vec3 vColor;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // 4-point film-style diamond starlight flare
    float core = exp(-dist * dist * 22.0);
    float streakX = exp(-abs(uv.y) * 24.0) * exp(-abs(uv.x) * 4.2);
    float streakY = exp(-abs(uv.x) * 24.0) * exp(-abs(uv.y) * 4.2);
    float flare = clamp(core + (streakX + streakY) * 0.62, 0.0, 1.0);

    float alpha = flare * vTwinkle * mix(0.68, 0.98, uIsDark);
    vec3 finalColor = mix(vColor * 0.72, vColor + vec3(0.32, 0.27, 0.18) * core, uIsDark);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

const DARK_GROUP_COLORS: Record<TechToken['group'], number> = {
  language: 0xffe08a,
  ai: 0x84b6ff,
  fullstack: 0xfff4d6,
  data: 0x6be8d1,
  devops: 0xf4b259,
};

const LIGHT_GROUP_COLORS: Record<TechToken['group'], number> = {
  language: 0x8a5b0c,
  ai: 0x1d4ed8,
  fullstack: 0x1f2532,
  data: 0x0f766e,
  devops: 0x934c0a,
};

function createTechLabelTexture(label: string, maxAnisotropy: number): {
  texture: THREE.CanvasTexture;
  aspect: number;
} {
  const width = 640;
  const height = 224;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, width, height);

    // Pure soft elliptical radial glow that reaches 0 alpha well inside all 4 canvas edges
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(1, 0.34);
    const grad = ctx.createRadialGradient(0, 0, 12, 0, 0, width * 0.36);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.36)');
    grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.12)');
    grad.addColorStop(0.85, 'rgba(255, 255, 255, 0.015)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, width * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const fontSize = Math.max(34, Math.min(50, Math.floor((430 / Math.max(label.length, 4)) * 1.4)));
    ctx.font = `700 ${fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Measure text for delicate centered luminous underline
    const measured = ctx.measureText(label);
    const lineHalf = Math.min(measured.width * 0.48, width * 0.34);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2 - lineHalf, height / 2 + fontSize * 0.72);
    ctx.lineTo(width / 2 + lineHalf, height / 2 + fontSize * 0.72);
    ctx.stroke();

    // Soft glowing aura pass
    ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
    ctx.shadowBlur = 16;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.fillText(label, width / 2, height / 2 - 2);

    // Crisp sharp core pass
    ctx.shadowBlur = 3;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(label, width / 2, height / 2 - 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.anisotropy = Math.min(maxAnisotropy, 4);
  texture.needsUpdate = true;

  return { texture, aspect: width / height };
}

interface TechFlowParticle {
  sprite: THREE.Sprite;
  material: THREE.SpriteMaterial;
  texture: THREE.CanvasTexture;
  group: TechToken['group'];
  dir: THREE.Vector3;
  radius: number;
  maxRadius: number;
  speed: number;
  baseScale: number;
  phase: number;
  swayAmp: number;
  swayFreq: number;
  initialOffset: number;
}

export function IntroGlitterStage({ isDark, onToggleTheme, onEnter }: IntroGlitterStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  const [replaySeed, setReplaySeed] = useState(0);
  const [readyForExit, setReadyForExit] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  isDarkRef.current = isDark;

  useEffect(() => {
    const timer = window.setTimeout(() => setReadyForExit(true), 650);
    return () => window.clearTimeout(timer);
  }, [replaySeed]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const bgHex = isDarkRef.current ? 0x05070d : 0xf5f0e6;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.042);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 140);
    camera.position.set(0, 0.18, 13.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDarkRef.current ? 1.18 : 1.04;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const envTexture = createStudioEnvironment(renderer);
    scene.environment = envTexture;

    // 3-point warm/cool cinema lighting rig
    const hemiLight = new THREE.HemisphereLight(
      isDarkRef.current ? 0xc2d4ff : 0xffffff,
      isDarkRef.current ? 0x261b0e : 0xc8b89a,
      isDarkRef.current ? 1.0 : 1.15,
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe1ad, 2.5);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6b9cff, 1.8);
    rimLight.position.set(-7, -3, -6);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xe5b95c, 22, 26, 1.7);
    warmFill.position.set(0, 0.4, 4.2);
    scene.add(warmFill);

    // Composite 7-part sculptural centerpiece (astrolabe / optical prism)
    const centerpiece = new THREE.Group();
    centerpiece.position.set(0, 0.14, -1.2);
    centerpiece.scale.setScalar(0.84);
    scene.add(centerpiece);

    const goldMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe6be63,
      metalness: 0.94,
      roughness: 0.16,
      clearcoat: 0.72,
      clearcoatRoughness: 0.14,
      emissive: 0x3b2a08,
      emissiveIntensity: 0.45,
    });

    const titaniumMaterial = new THREE.MeshStandardMaterial({
      color: isDarkRef.current ? 0x8a97ae : 0x525a6a,
      metalness: 0.9,
      roughness: 0.34,
    });

    const bronzeMaterial = new THREE.MeshStandardMaterial({
      color: 0xb18135,
      metalness: 0.88,
      roughness: 0.28,
    });

    const prismMaterial = new THREE.MeshPhysicalMaterial({
      color: isDarkRef.current ? 0x8fb5ff : 0x2f5db8,
      metalness: 0.08,
      roughness: 0.12,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.24 : 0.88,
      ior: 1.65,
      thickness: 1.4,
      clearcoat: 1.0,
    });

    const outerRingGeo = new THREE.TorusGeometry(3.25, 0.048, 16, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, goldMaterial);
    centerpiece.add(outerRing);

    const tickGeo = new THREE.BoxGeometry(0.026, 0.15, 0.036);
    const ticks = new THREE.InstancedMesh(tickGeo, goldMaterial, 36);
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2;
      const radius = 3.06;
      _dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      _dummy.rotation.set(0, 0, angle + Math.PI / 2);
      const isMajor = i % 3 === 0;
      _dummy.scale.set(isMajor ? 1.55 : 1, isMajor ? 1.48 : 0.85, 1);
      _dummy.updateMatrix();
      ticks.setMatrixAt(i, _dummy.matrix);
    }
    ticks.instanceMatrix.needsUpdate = true;
    ticks.computeBoundingSphere();
    centerpiece.add(ticks);

    const midRingGeo = new THREE.TorusGeometry(2.58, 0.034, 16, 80);
    const midRing = new THREE.Mesh(midRingGeo, titaniumMaterial);
    midRing.rotation.x = Math.PI * 0.34;
    midRing.rotation.y = Math.PI * 0.18;
    centerpiece.add(midRing);

    const innerRingGeo = new THREE.TorusGeometry(1.94, 0.025, 14, 72);
    const innerRing = new THREE.Mesh(innerRingGeo, bronzeMaterial);
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.z = Math.PI * 0.22;
    centerpiece.add(innerRing);

    const prismGeo = new THREE.OctahedronGeometry(1.15, 0);
    const prism = new THREE.Mesh(prismGeo, prismMaterial);
    centerpiece.add(prism);

    const cageGeo = new THREE.IcosahedronGeometry(1.56, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xf1c96a,
      transparent: true,
      opacity: isDarkRef.current ? 0.45 : 0.55,
    });
    const cage = new THREE.LineSegments(cageEdges, cageMat);
    centerpiece.add(cage);

    const coreGeo = new THREE.OctahedronGeometry(0.4, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xffe8ad,
      emissive: 0xe5b95c,
      emissiveIntensity: 1.9,
      roughness: 0.18,
      metalness: 0.4,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    centerpiece.add(coreMesh);

    // Subtle radiant radial energy stream rays shooting out in all directions
    const rayGroup = new THREE.Group();
    rayGroup.position.set(0, 0.14, -1.2);
    scene.add(rayGroup);

    const rayGeometries: THREE.BufferGeometry[] = [];
    const rayMaterials: THREE.LineBasicMaterial[] = [];
    const rayCount = 24;
    for (let i = 0; i < rayCount; i++) {
      // Fibonacci sphere directions for balanced 360-degree radiance
      const y = 1 - (i / (rayCount - 1)) * 2;
      const rPlane = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = i * 2.399963229728653;
      const dx = Math.cos(theta) * rPlane;
      const dz = Math.sin(theta) * rPlane;

      const pts: THREE.Vector3[] = [];
      const segments = 12;
      const bend = (i % 2 === 0 ? 1 : -1) * 0.55;
      for (let s = 0; s <= segments; s++) {
        const t = s / segments;
        const dist = 1.6 + t * 9.8;
        pts.push(
          new THREE.Vector3(
            dx * dist + Math.sin(t * Math.PI) * bend * dz,
            y * dist * 0.7 + Math.sin(t * Math.PI) * 0.25,
            dz * dist - Math.sin(t * Math.PI) * bend * dx,
          ),
        );
      }
      const rayGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const isGoldRay = i % 2 === 0;
      const rayMat = new THREE.LineBasicMaterial({
        color: isGoldRay ? 0xe8be62 : 0x6ea6ff,
        transparent: true,
        opacity: isDarkRef.current ? 0.16 : 0.12,
        blending: isDarkRef.current ? THREE.AdditiveBlending : THREE.NormalBlending,
      });
      rayGeometries.push(rayGeo);
      rayMaterials.push(rayMat);
      rayGroup.add(new THREE.Line(rayGeo, rayMat));
    }

    // Glowing & Flowing Tech Stack Sprites in ALL 3D Directions
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const techParticles: TechFlowParticle[] = [];
    const techGroup = new THREE.Group();
    scene.add(techGroup);

    const totalTokens = INTRO_TECH_STACK.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    INTRO_TECH_STACK.forEach((token, idx) => {
      const { texture, aspect } = createTechLabelTexture(token.label, maxAnisotropy);
      const colorHex = isDarkRef.current
        ? DARK_GROUP_COLORS[token.group]
        : LIGHT_GROUP_COLORS[token.group];

      const material = new THREE.SpriteMaterial({
        map: texture,
        color: colorHex,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: isDarkRef.current ? THREE.AdditiveBlending : THREE.NormalBlending,
      });

      const sprite = new THREE.Sprite(material);

      // Distribute flow direction uniformly across all directions using Fibonacci sphere
      // Stretch horizontally slightly to match widescreen cinema framing
      const yNorm = 1 - ((idx + 0.5) / totalTokens) * 2;
      const ringRadius = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
      const theta = idx * goldenAngle + (idx % 3) * 0.25;

      const dir = new THREE.Vector3(
        Math.cos(theta) * ringRadius * 1.48,
        yNorm * 0.88,
        Math.sin(theta) * ringRadius * 0.96,
      ).normalize();

      // Avoid dead-center z-axis tunnel directly into camera lens
      if (Math.abs(dir.x) < 0.28 && Math.abs(dir.y) < 0.24) {
        dir.x += dir.x >= 0 ? 0.55 : -0.55;
        dir.y += idx % 2 === 0 ? 0.35 : -0.35;
        dir.normalize();
      }

      const maxRadius = 11.4 + (idx % 4) * 0.9;
      const initialRadius = 4.2 + ((idx * 1.97) % (maxRadius - 4.2));
      const baseScale = token.group === 'language' || token.group === 'ai' ? 2.18 : 1.96;

      sprite.scale.set(baseScale * aspect * 0.56, baseScale * 0.56, 1);
      sprite.position.copy(dir).multiplyScalar(initialRadius);
      sprite.position.z -= 0.8;

      techGroup.add(sprite);
      techParticles.push({
        sprite,
        material,
        texture,
        group: token.group,
        dir,
        radius: initialRadius,
        maxRadius,
        speed: 0.72 + (idx % 5) * 0.22,
        baseScale,
        phase: idx * 0.67,
        swayAmp: 0.14 + (idx % 3) * 0.08,
        swayFreq: 0.55 + (idx % 4) * 0.16,
        initialOffset: aspect,
      });
    });

    // Volumetric GLSL Glitter Particle Field
    const particleCount = 1350;
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color('#FFE8A3'),
      new THREE.Color('#E5B95C'),
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#73B0FF'),
      new THREE.Color('#6CE8D1'),
    ];

    for (let i = 0; i < particleCount; i++) {
      const radialBias =
        Math.random() < 0.4 ? 1.8 + Math.random() * 4.2 : 4.2 + Math.random() * 12.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      positions[i * 3] = Math.cos(theta) * Math.cos(phi) * radialBias * 1.5;
      positions[i * 3 + 1] = Math.sin(phi) * radialBias * 0.78;
      positions[i * 3 + 2] = (Math.random() - 0.45) * 15.0;

      sizes[i] = 0.55 + Math.pow(Math.random(), 2.1) * 2.25;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.7 + Math.random() * 1.6;

      const swatch = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = swatch.r;
      colors[i * 3 + 1] = swatch.g;
      colors[i * 3 + 2] = swatch.b;
    }

    const glitterGeo = new THREE.BufferGeometry();
    glitterGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    glitterGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    glitterGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    glitterGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    glitterGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    const glitterMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
        uIsDark: { value: isDarkRef.current ? 1.0 : 0.0 },
      },
      vertexShader: GLITTER_VERTEX_SHADER,
      fragmentShader: GLITTER_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: isDarkRef.current ? THREE.AdditiveBlending : THREE.NormalBlending,
    });

    const glitterPoints = new THREE.Points(glitterGeo, glitterMat);
    scene.add(glitterPoints);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (event: PointerEvent) => {
      _pointerTarget.x = (event.clientX / window.innerWidth) * 2 - 1;
      _pointerTarget.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      glitterMat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    };
    window.addEventListener('resize', onResize);

    const frameHandle: FrameHandle = { id: 0, isTimeout: false, disposed: false };
    const startTime = performance.now();
    let lastTime = startTime;

    const applyThemeColors = () => {
      const dark = isDarkRef.current;
      const targetBg = dark ? 0x05070d : 0xf5f0e6;
      (scene.background as THREE.Color).setHex(targetBg);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.setHex(targetBg);
      }
      renderer.toneMappingExposure = dark ? 1.18 : 1.04;
      hemiLight.color.setHex(dark ? 0xc2d4ff : 0xffffff);
      hemiLight.groundColor.setHex(dark ? 0x261b0e : 0xc8b89a);
      hemiLight.intensity = dark ? 1.0 : 1.15;
      titaniumMaterial.color.setHex(dark ? 0x8a97ae : 0x525a6a);
      prismMaterial.color.setHex(dark ? 0x8fb5ff : 0x2f5db8);
      cageMat.opacity = dark ? 0.36 : 0.45;
      glitterMat.uniforms.uIsDark.value = dark ? 1.0 : 0.0;
      glitterMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;

      for (let i = 0; i < rayMaterials.length; i++) {
        rayMaterials[i].opacity = dark ? 0.16 : 0.12;
        rayMaterials[i].blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      }

      const colorMap = dark ? DARK_GROUP_COLORS : LIGHT_GROUP_COLORS;
      for (let i = 0; i < techParticles.length; i++) {
        const tp = techParticles[i];
        tp.material.color.setHex(colorMap[tp.group]);
        tp.material.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      }
    };

    const tick = () => {
      if (frameHandle.disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      applyThemeColors();

      const targetZ = prefersReduced ? 12.6 : 12.1 + Math.exp(-elapsed * 0.7) * 2.4;
      _pointerCurrent.x = THREE.MathUtils.damp(_pointerCurrent.x, _pointerTarget.x, 3.2, dt);
      _pointerCurrent.y = THREE.MathUtils.damp(_pointerCurrent.y, _pointerTarget.y, 3.2, dt);

      camera.position.x = _pointerCurrent.x * 0.9;
      camera.position.y = 0.18 + _pointerCurrent.y * 0.48;
      camera.position.z = targetZ;
      camera.lookAt(0, 0.08, -1.0);

      // Position & fade flowing tech stack sprites in ALL directions
      for (let i = 0; i < techParticles.length; i++) {
        const tp = techParticles[i];
        if (!prefersReduced) {
          tp.radius += tp.speed * dt * 1.15;
          if (tp.radius > tp.maxRadius) {
            tp.radius = 2.0 + (tp.radius - tp.maxRadius) * 0.1;
          }
        }

        const rNorm = (tp.radius - 2.0) / (tp.maxRadius - 2.0);
        const swayX = prefersReduced ? 0 : Math.sin(elapsed * tp.swayFreq + tp.phase) * tp.swayAmp;
        const swayY = prefersReduced ? 0 : Math.cos(elapsed * tp.swayFreq * 0.8 + tp.phase) * tp.swayAmp;

        const px = tp.dir.x * tp.radius * 1.18 + swayX;
        const py = tp.dir.y * tp.radius * 0.76 + swayY;
        const pz = tp.dir.z * tp.radius - 0.85;

        tp.sprite.position.set(px, py, pz);

        // Scale subtly grows as items burst outward in perspective
        const pulse = prefersReduced ? 1 : 0.92 + 0.14 * Math.sin(elapsed * 2.4 + tp.phase);
        const scaleFactor = tp.baseScale * (0.46 + 0.34 * rNorm) * pulse;
        tp.sprite.scale.set(scaleFactor * tp.initialOffset, scaleFactor, 1);

        // Smooth edge fade-in at core & fade-out at outer horizon
        const edgeFade = Math.sin(Math.min(Math.max(rNorm, 0), 1) * Math.PI);

        // Protect center title/tagline/button oval cleanly while tech labels glow all around
        const titleClearX = Math.abs(px) / 4.85;
        const titleClearY = Math.abs(py + 0.15) / 2.65;
        const centerDist = Math.sqrt(titleClearX * titleClearX + titleClearY * titleClearY);
        const centerGuard = THREE.MathUtils.smoothstep(centerDist, 0.72, 1.32);
        const opacityBase = isDarkRef.current ? 0.98 : 0.9;

        // Avoid blocking when sprite shoots very close past the camera plane
        const nearFade = pz > 8.4 ? Math.max(0, 1 - (pz - 8.4) / 2.2) : 1;

        tp.material.opacity = centerGuard * Math.max(0.24, edgeFade) * nearFade * opacityBase;
      }

      if (!prefersReduced) {
        glitterMat.uniforms.uTime.value = elapsed;
        outerRing.rotation.z = elapsed * 0.16;
        ticks.rotation.z = elapsed * 0.16;
        midRing.rotation.y = Math.PI * 0.18 + elapsed * 0.28;
        midRing.rotation.x = Math.PI * 0.34 + Math.sin(elapsed * 0.35) * 0.18;
        innerRing.rotation.z = Math.PI * 0.22 - elapsed * 0.38;
        prism.rotation.y = elapsed * 0.45;
        prism.rotation.x = elapsed * 0.25;
        cage.rotation.y = -elapsed * 0.22;
        cage.rotation.x = elapsed * 0.14;
        coreMesh.rotation.y = -elapsed * 0.65;
        glitterPoints.rotation.y = elapsed * 0.03 + _pointerCurrent.x * 0.08;
        rayGroup.rotation.y = elapsed * 0.05;
        rayGroup.rotation.z = elapsed * 0.03;
      }

      renderer.render(scene, camera);

      if (prefersReduced) return;
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, frameHandle, tick);
      } else {
        frameHandle.isTimeout = false;
        frameHandle.id = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      cancelFrameHandle(frameHandle);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      outerRingGeo.dispose();
      tickGeo.dispose();
      midRingGeo.dispose();
      innerRingGeo.dispose();
      prismGeo.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      coreGeo.dispose();
      glitterGeo.dispose();
      goldMaterial.dispose();
      titaniumMaterial.dispose();
      bronzeMaterial.dispose();
      prismMaterial.dispose();
      cageMat.dispose();
      coreMat.dispose();
      glitterMat.dispose();
      for (const g of rayGeometries) g.dispose();
      for (const m of rayMaterials) m.dispose();
      for (const tp of techParticles) {
        tp.texture.dispose();
        tp.material.dispose();
      }
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [replaySeed]);

  const handleEnter = (sectionId?: string) => {
    setMobileNavOpen(false);
    setIsLeaving(true);
    window.setTimeout(() => {
      onEnter(sectionId);
    }, 360);
  };

  const handleReplay = () => {
    setReadyForExit(false);
    setReplaySeed((prev) => prev + 1);
  };

  return (
    <section
      aria-label="Cinematic introduction"
      data-testid="intro-stage"
      className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-500 ${
        isLeaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      } ${isDark ? 'bg-[#05070D]' : 'bg-[#F5F0E6]'}`}
    >
      {/* Dedicated WebGL Mount Container */}
      <div
        ref={mountRef}
        data-testid="intro-webgl-canvas"
        className="absolute inset-0 w-full h-full"
      />

      {/* Dramatic film light sweep overlays (pure CSS transform/opacity) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className={`intro-beam absolute -top-1/2 left-0 w-[34vw] h-[220vh] ${
            isDark
              ? 'bg-gradient-to-r from-transparent via-[#F7DFA0]/16 to-transparent'
              : 'bg-gradient-to-r from-transparent via-[#C6922B]/14 to-transparent'
          }`}
        />
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-[radial-gradient(ellipse_44%_38%_at_50%_52%,rgba(5,7,13,0.72)_0%,rgba(5,7,13,0.18)_62%,rgba(5,7,13,0.68)_100%)]'
              : 'bg-[radial-gradient(ellipse_44%_38%_at_50%_52%,rgba(245,240,230,0.82)_0%,rgba(245,240,230,0.22)_62%,rgba(245,240,230,0.7)_100%)]'
          }`}
        />
      </div>

      {/* Top Navigation Bar directly above the Intro Title */}
      <header className="relative z-20 border-b border-black/10 dark:border-white/10 bg-[#F5F0E6]/92 dark:bg-[#060911]/88">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 px-6 lg:px-10 h-14">
          <div className="inline-flex items-center gap-3 min-w-0">
            <img
              src={PROFILE.avatarPath}
              alt=""
              className="w-8 h-8 rounded-full object-cover object-[59%_22%] border border-[#9A6B16]/50 dark:border-[#E5B95C]/60 shrink-0"
            />
            <span
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-sm sm:text-base font-semibold tracking-[0.14em] text-[#111318] dark:text-[#F4F5F7] whitespace-nowrap shrink-0"
            >
              {PROFILE.fullName}
            </span>
          </div>

          <p className="hidden lg:block text-xs font-medium tracking-wide text-[#9A6B16] dark:text-[#E5B95C] truncate">
            {PROFILE.displayRole} · {PROFILE.location}
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-black/12 dark:border-white/15 bg-white/95 dark:bg-[#11151E]/95 px-3 py-1.5 text-xs font-medium text-[#111318] dark:text-[#F4F5F7] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
            </button>
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay intro animation"
              className="inline-flex items-center gap-1.5 rounded-lg border border-black/12 dark:border-white/15 bg-white/95 dark:bg-[#11151E]/95 px-3 py-1.5 text-xs font-medium text-[#111318] dark:text-[#F4F5F7] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Replay</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileNavOpen}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-black/12 dark:border-white/15 text-[#111318] dark:text-[#F4F5F7] cursor-pointer"
            >
              {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* All 14 section links right above the intro stage */}
        <nav
          aria-label="Intro sections navigation"
          className="hidden md:block border-t border-black/8 dark:border-white/8"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 h-10 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
            {SECTION_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleEnter(link.id)}
                className="text-xs font-medium text-[#3D4352] dark:text-[#C5CDDD] hover:text-[#9A6B16] dark:hover:text-[#F2CB70] underline-offset-4 hover:underline decoration-[#9A6B16] dark:decoration-[#E5B95C] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
              >
                {link.id === 'machine-learning' ? 'ML' : link.label}
              </button>
            ))}
          </div>
        </nav>

        {mobileNavOpen && (
          <nav
            aria-label="Mobile intro sections navigation"
            className="md:hidden border-t border-black/10 dark:border-white/10 bg-[#F5F0E6] dark:bg-[#0B0E15] px-6 py-4"
          >
            <div className="grid grid-cols-2 gap-2">
              {SECTION_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleEnter(link.id)}
                  className="text-left px-3 py-2 rounded-lg text-sm font-medium text-[#3D4352] dark:text-[#C9CFD9] hover:bg-black/5 dark:hover:bg-white/5 hover:text-[#111318] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Centered Cinema Title Composition */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-176px)] px-6 text-center pointer-events-none">
        <p className="intro-rise text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-[#4B5160] dark:text-[#DCE4F2] mb-5">
          {PROFILE.location}
        </p>

        <h1
          key={replaySeed}
          style={{ fontFamily: 'var(--font-display)' }}
          className="intro-rise intro-title-gold font-semibold tracking-[0.16em] text-[clamp(2.85rem,7.2vw,6.25rem)] leading-[1.05] select-none"
        >
          {PROFILE.fullName.toUpperCase()}
        </h1>

        <div className="intro-rise-delay-1 mt-6 h-px w-36 sm:w-56 bg-gradient-to-r from-transparent via-[#9A6B16] dark:via-[#F3C968] to-transparent" />

        <p className="intro-rise-delay-1 mt-6 text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#9A6B16] dark:text-[#F0C666]">
          {PROFILE.displayRole}
        </p>

        <p className="intro-rise-delay-1 mt-3 max-w-2xl text-balance text-sm sm:text-base font-medium text-[#2E3440] dark:text-[#E2E8F4] leading-relaxed">
          {PROFILE.tagline}
        </p>

        <p className="intro-rise-delay-2 mt-4 max-w-xl text-xs font-mono tracking-wide text-[#5A6070] dark:text-[#9BB6E6]">
          Python · Java · Spring Boot · Agentic AI · LLMs · MERN · Oracle EBS R12 · SQL
        </p>

        <div className="intro-rise-delay-2 mt-8 flex flex-wrap items-center justify-center gap-4 pointer-events-auto">
          <button
            type="button"
            onClick={() => handleEnter()}
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#9A6B16] hover:bg-[#825911] dark:bg-[#E5B95C] dark:hover:bg-[#F5CE74] px-7 py-3.5 text-sm font-semibold text-white dark:text-[#090B10] shadow-lg shadow-[#E5B95C]/20 transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B95C]"
          >
            <span>Enter Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Subtle bottom skip prompt */}
      <div className="relative z-10 flex justify-center pt-2 pb-6">
        <button
          type="button"
          onClick={() => handleEnter()}
          className={`text-xs font-medium tracking-wide text-[#4B5160] dark:text-[#C0CAE0] hover:text-[#111318] dark:hover:text-white transition-all cursor-pointer whitespace-nowrap px-3 py-1 rounded-md ${
            readyForExit ? 'opacity-100' : 'opacity-75'
          }`}
        >
          Skip intro and explore
        </button>
      </div>
    </section>
  );
}
