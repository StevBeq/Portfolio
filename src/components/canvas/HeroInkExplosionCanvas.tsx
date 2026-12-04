"use client";

import React, { useEffect, useRef } from "react";
import { gsap, isLowEndDevice, prefersReducedMotion } from "@/lib/gsap";

export interface IntroCinemaState {
  /**
   * 0.00..0.34 = Distant Nebula Awakening
   * 0.34..0.45 = Gravitational Implosion
   * 0.45..0.88 = Detonation & Space Fly-Through Film
   * 0.88..1.00 = Settled Hero Orbit
   */
  progress: number;
  detonateTick: number;
}

export interface ConstellationHoverState {
  active: boolean;
  sectorIdx: number;
  starIdx: number;
  color: string;
}

export interface ConstellationPulseState {
  tick: number;
  x: number;
  y: number;
}

export interface PointerParallaxState {
  x: number;
  y: number;
}

export interface ConstellationStar {
  techId: string;
  nx: number;
  ny: number;
  isPrimary: boolean;
  depth: number;
}

export interface ConstellationMicroStar {
  nx: number;
  ny: number;
  r: number;
  phase: number;
  connectTo?: number;
}

export interface ConstellationSectorSpec {
  id: string;
  stars: readonly ConstellationStar[];
  edges: readonly (readonly [number, number, boolean])[];
  microStars: readonly ConstellationMicroStar[];
}

export interface ConstellationProjOut {
  x: number;
  y: number;
  scale: number;
  alpha: number;
  focus: number;
}

export const CONSTELLATION_SECTORS: readonly ConstellationSectorSpec[] = [
  // 01 Web Platforms — Hexa-Constellation
  {
    id: "web",
    stars: [
      { techId: "nextjs", nx: -0.22, ny: -0.18, isPrimary: true, depth: 1.0 },
      { techId: "react", nx: 0.24, ny: -0.06, isPrimary: true, depth: 1.05 },
      { techId: "typescript", nx: 0.02, ny: -0.78, isPrimary: false, depth: 0.9 },
      { techId: "vue", nx: 0.82, ny: 0.28, isPrimary: false, depth: 0.85 },
      { techId: "vite", nx: 0.26, ny: 0.8, isPrimary: false, depth: 0.95 },
      { techId: "tailwind", nx: -0.74, ny: 0.44, isPrimary: false, depth: 0.9 },
    ],
    edges: [
      [0, 1, true],
      [2, 0, false],
      [2, 1, false],
      [1, 3, false],
      [3, 4, false],
      [4, 5, false],
      [5, 0, false],
      [0, 4, false],
    ],
    microStars: [
      { nx: -0.84, ny: -0.52, r: 1.4, phase: 0.4, connectTo: 0 },
      { nx: 0.62, ny: -0.62, r: 1.2, phase: 1.7, connectTo: 2 },
      { nx: 0.94, ny: -0.22, r: 1.5, phase: 2.9, connectTo: 3 },
      { nx: -0.26, ny: 0.92, r: 1.3, phase: 4.1, connectTo: 5 },
      { nx: 0.72, ny: 0.86, r: 1.1, phase: 5.2, connectTo: 4 },
    ],
  },
  // 02 Mobile Apps — Tri-Constellation
  {
    id: "mobile",
    stars: [
      { techId: "flutter", nx: -0.06, ny: -0.72, isPrimary: true, depth: 1.05 },
      { techId: "dart", nx: 0.34, ny: 0.04, isPrimary: true, depth: 1.0 },
      { techId: "firebase", nx: -0.26, ny: 0.72, isPrimary: false, depth: 0.92 },
    ],
    edges: [
      [0, 1, true],
      [1, 2, false],
      [2, 0, false],
    ],
    microStars: [
      { nx: -0.62, ny: -0.44, r: 1.5, phase: 0.8, connectTo: 0 },
      { nx: 0.56, ny: -0.58, r: 1.2, phase: 2.1, connectTo: 0 },
      { nx: 0.76, ny: 0.24, r: 1.4, phase: 3.4, connectTo: 1 },
      { nx: -0.68, ny: 0.36, r: 1.2, phase: 4.6, connectTo: 2 },
      { nx: 0.22, ny: 0.88, r: 1.1, phase: 5.5, connectTo: 2 },
    ],
  },
  // 03 Backend & APIs — Pentagon Reactor Constellation
  {
    id: "backend",
    stars: [
      { techId: "laravel", nx: -0.42, ny: -0.28, isPrimary: true, depth: 1.0 },
      { techId: "rust", nx: 0.34, ny: -0.34, isPrimary: true, depth: 1.06 },
      { techId: "php", nx: -0.58, ny: 0.44, isPrimary: false, depth: 0.94 },
      { techId: "python", nx: 0.04, ny: 0.62, isPrimary: false, depth: 0.9 },
      { techId: "git", nx: 0.68, ny: 0.26, isPrimary: false, depth: 0.88 },
    ],
    edges: [
      [0, 1, true],
      [0, 2, false],
      [2, 3, false],
      [3, 4, false],
      [4, 1, false],
      [1, 3, false],
    ],
    microStars: [
      { nx: -0.82, ny: -0.5, r: 1.4, phase: 1.1, connectTo: 0 },
      { nx: 0.02, ny: -0.82, r: 1.3, phase: 2.4, connectTo: 1 },
      { nx: 0.86, ny: -0.48, r: 1.5, phase: 3.7, connectTo: 1 },
      { nx: -0.86, ny: 0.66, r: 1.2, phase: 4.8, connectTo: 2 },
      { nx: 0.88, ny: 0.68, r: 1.2, phase: 5.9, connectTo: 4 },
    ],
  },
  // 04 Database & Cloud — Relational Diamond Constellation
  {
    id: "database",
    stars: [
      { techId: "postgresql", nx: -0.36, ny: -0.44, isPrimary: true, depth: 1.05 },
      { techId: "docker", nx: 0.38, ny: -0.4, isPrimary: true, depth: 1.02 },
      { techId: "supabase", nx: -0.64, ny: 0.28, isPrimary: false, depth: 0.94 },
      { techId: "mysql", nx: -0.02, ny: 0.64, isPrimary: false, depth: 0.92 },
      { techId: "firebase", nx: 0.64, ny: 0.32, isPrimary: false, depth: 0.88 },
    ],
    edges: [
      [0, 1, true],
      [0, 2, false],
      [2, 3, false],
      [3, 4, false],
      [4, 1, false],
      [0, 3, false],
    ],
    microStars: [
      { nx: -0.84, ny: -0.58, r: 1.3, phase: 0.6, connectTo: 0 },
      { nx: 0.02, ny: -0.86, r: 1.4, phase: 1.9, connectTo: 0 },
      { nx: 0.86, ny: -0.52, r: 1.2, phase: 3.1, connectTo: 1 },
      { nx: -0.88, ny: 0.56, r: 1.2, phase: 4.4, connectTo: 2 },
      { nx: 0.86, ny: 0.72, r: 1.5, phase: 5.7, connectTo: 4 },
    ],
  },
];

// Dramatic 4-Corner Galactic Camera Waypoints (Bottom-Left -> Top-Left -> Bottom-Right -> Top-Right)
const GALAXY_POV_WAYPOINTS = [
  { yaw: -0.62, pitch: -0.34, coreX: -0.24, coreY: 0.24, zoom: 1.56, camZ: 240 },
  { yaw: -0.18, pitch: 0.36, coreX: -0.2, coreY: -0.22, zoom: 1.48, camZ: 270 },
  { yaw: 0.56, pitch: -0.32, coreX: 0.2, coreY: 0.22, zoom: 1.62, camZ: 295 },
  { yaw: 1.05, pitch: 0.3, coreX: 0.22, coreY: -0.2, zoom: 1.52, camZ: 230 },
] as const;

// 2D Galactic Sky Map coordinates for wide diagonal camera sweeps across distant star clusters
const SECTOR_SKY_COORDS = [
  { x: -1.05, y: 0.42 },
  { x: -0.38, y: -0.58 },
  { x: 0.58, y: 0.54 },
  { x: 1.35, y: -0.36 },
] as const;

interface SkyCoordOut {
  x: number;
  y: number;
}

function sampleSkyCameraInto(pillarProg: number, out: SkyCoordOut): void {
  const maxIdx = SECTOR_SKY_COORDS.length - 1;
  const clamped = Math.max(0, Math.min(maxIdx, pillarProg));
  const i0 = Math.floor(clamped);
  const i1 = Math.min(maxIdx, i0 + 1);
  const f = clamped - i0;
  const smooth = f * f * (3 - 2 * f);
  const a = SECTOR_SKY_COORDS[i0];
  const b = SECTOR_SKY_COORDS[i1];
  const arcSign = i0 % 2 === 0 ? -1 : 1;
  out.x = a.x + (b.x - a.x) * smooth;
  out.y = a.y + (b.y - a.y) * smooth + Math.sin(smooth * Math.PI) * 0.14 * arcSign;
}

const skyCamProjScratch: SkyCoordOut = { x: 0, y: 0 };

export function projectConstellationStarInto(
  sectorIdx: number,
  nx: number,
  ny: number,
  depth: number,
  pillarProg: number,
  sectorBlend: number,
  burstOut: number,
  width: number,
  height: number,
  parallaxX: number,
  parallaxY: number,
  timeSec: number,
  reducedMotion: boolean,
  out: ConstellationProjOut
): void {
  const isMobile = width < 768;
  const stageCx = isMobile ? width * 0.5 : width * 0.69;
  const stageCy = isMobile ? height * 0.72 : height * 0.5;
  const spanX = isMobile ? Math.min(width * 0.34, 170) : Math.min(width * 0.21, 275);
  const spanY = isMobile ? Math.min(height * 0.16, 115) : Math.min(height * 0.28, 225);

  const d = sectorIdx - pillarProg;
  const absD = Math.abs(d);
  sampleSkyCameraInto(pillarProg, skyCamProjScratch);
  const targetSky = SECTOR_SKY_COORDS[sectorIdx] ?? SECTOR_SKY_COORDS[0];
  const skyDx = targetSky.x - skyCamProjScratch.x;
  const skyDy = targetSky.y - skyCamProjScratch.y;

  const panSpanX = isMobile ? width * 0.96 : width * 0.72;
  const panSpanY = isMobile ? height * 0.44 : height * 0.66;

  const entrySpread = 1 + (1 - sectorBlend) * 0.58;
  const entryShiftX = (1 - sectorBlend) * width * 0.18;
  const entryShiftY = (1 - sectorBlend) * -height * 0.08;
  const burstExpand = 1 + burstOut * 0.52;

  const originX = stageCx + skyDx * panSpanX + entryShiftX;
  const originY = stageCy + skyDy * panSpanY + entryShiftY;

  const depthScale = (1 / (1 + absD * 0.88)) * (0.76 + sectorBlend * 0.24);
  const spread = entrySpread * burstExpand * depthScale;

  const floatX = reducedMotion
    ? 0
    : Math.sin(timeSec * 0.95 + sectorIdx * 1.7 + nx * 4.2) * 2.8;
  const floatY = reducedMotion
    ? 0
    : Math.cos(timeSec * 0.85 + sectorIdx * 1.3 + ny * 3.8) * 2.4;

  out.x = originX + nx * spanX * spread + parallaxX * depth * 14 + floatX;
  out.y = originY + ny * spanY * spread + parallaxY * depth * 12 + floatY;
  out.scale = Math.max(0.45, depthScale * (1 - burstOut * 0.14));
  out.focus = Math.max(0, 1 - absD * 1.28);
  out.alpha = Math.max(0, 1 - absD * 0.88) * sectorBlend * (1 - burstOut);
}

interface Meteor3D {
  ringIndex: 0 | 1 | 2;
  angle: number;
  angularSpeed: number;
  radius: number;
  radialOffset: number;
  yOffset: number;
  cosTX: number;
  sinTX: number;
  cosTZ: number;
  sinTZ: number;
  baseWidth: number;
  tailLen: number;
  color: string;
  isComet: boolean;
  dispX: number;
  dispY: number;
  vx: number;
  vy: number;
}

interface ClickPulse {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface ClickSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  color: string;
}

const METEOR_COLORS = [
  "#2F6BF2",
  "#2F6BF2",
  "#2F6BF2",
  "#5887F6",
  "#9DB8FB",
  "#C7D8FC",
  "#F4F5F8",
] as const;

const RING_CONFIGS = [
  {
    tiltX: 0.48,
    tiltZ: -0.22,
    cosTX: Math.cos(0.48),
    sinTX: Math.sin(0.48),
    cosTZ: Math.cos(-0.22),
    sinTZ: Math.sin(-0.22),
    rScale: 0.42,
    speedSign: 1,
  },
  {
    tiltX: -0.34,
    tiltZ: 0.3,
    cosTX: Math.cos(-0.34),
    sinTX: Math.sin(-0.34),
    cosTZ: Math.cos(0.3),
    sinTZ: Math.sin(0.3),
    rScale: 0.33,
    speedSign: -1,
  },
  {
    tiltX: 0.62,
    tiltZ: 0.14,
    cosTX: Math.cos(0.62),
    sinTX: Math.sin(0.62),
    cosTZ: Math.cos(0.14),
    sinTZ: Math.sin(0.14),
    rScale: 0.53,
    speedSign: 1,
  },
] as const;

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

interface HeroInkExplosionCanvasProps {
  active?: boolean;
  paused?: boolean;
  introCinemaRef?: React.RefObject<IntroCinemaState>;
  cosmosStageRef?: React.RefObject<number>;
  cosmosExitRef?: React.RefObject<number>;
  sectorBlendRef?: React.RefObject<number>;
  sectorPillarRef?: React.RefObject<number>;
  sectorBurstRef?: React.RefObject<number>;
  constellationHoverRef?: React.RefObject<ConstellationHoverState>;
  constellationPulseRef?: React.RefObject<ConstellationPulseState>;
  pointerParallaxRef?: React.RefObject<PointerParallaxState>;
  className?: string;
}

/**
 * High-efficiency 60fps True-3D Perspective Orbital Cosmos:
 * - Zero-GC hot loop with pre-allocated scratch buffers
 * - 4-Act Cinematic Space Opening Film (Distant Nebula -> Singularity Implosion -> Fly-Through Warp -> Hero)
 * - Continuous Single-Universe Camera Pan across 4 Constellation Sectors in Scene 2
 */
export function HeroInkExplosionCanvas({
  active = true,
  paused = false,
  introCinemaRef,
  cosmosStageRef,
  cosmosExitRef,
  sectorBlendRef,
  sectorPillarRef,
  sectorBurstRef,
  constellationHoverRef,
  constellationPulseRef,
  pointerParallaxRef,
  className = "",
}: HeroInkExplosionCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef(active);
  const pausedRef = useRef(paused);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const smoothTiltRef = useRef({ yaw: 0, pitch: 0 });
  const pulsesRef = useRef<ClickPulse[]>([]);
  const sparksRef = useRef<ClickSpark[]>([]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = prefersReducedMotion();
    const lowEnd = isLowEndDevice();
    const meteorCount = reducedMotion ? 44 : lowEnd ? 56 : 88;

    let width = Math.max(320, container.clientWidth || window.innerWidth);
    let height = Math.max(320, container.clientHeight || window.innerHeight);
    let currentDpr = 1;
    let meteors: Meteor3D[] = [];
    let stars: Array<{ x: number; y: number; r: number; a: number; depth: number }> = [];
    let isCancelled = false;
    let lastDetonateTick = introCinemaRef?.current?.detonateTick ?? 0;
    let lastConstellationPulseTick = constellationPulseRef?.current?.tick ?? 0;

    // Pre-allocated scratch buffers (0 heap allocations in renderFrame)
    const ptsX = new Float32Array(3);
    const ptsY = new Float32Array(3);
    const starX = new Float32Array(8);
    const starY = new Float32Array(8);
    const starScale = new Float32Array(8);
    const starAlpha = new Float32Array(8);
    const starProjScratch: ConstellationProjOut = { x: 0, y: 0, scale: 1, alpha: 1, focus: 0 };
    const microProjScratch: ConstellationProjOut = { x: 0, y: 0, scale: 1, alpha: 1, focus: 0 };
    const projOut = { sx: 0, sy: 0, scale: 1 };
    const ringOut = { x: 0, y: 0, z: 0 };

    const spawnRadialSparks = (x: number, y: number, count: number, baseSpeed: number) => {
      const sparks = sparksRef.current;
      for (let k = 0; k < count; k++) {
        const a = (k / count) * Math.PI * 2 + (k % 3) * 0.09;
        const sp = baseSpeed + (k % 5) * 0.95;
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          alpha: 0.94,
          size: k % 5 === 0 ? 2.0 : 1.3,
          color: k % 6 === 0 ? "#E0462E" : k % 3 === 0 ? "#F4F5F8" : "#9DB8FB",
        });
      }
      if (sparks.length > 90) {
        sparks.splice(0, sparks.length - 90);
      }
    };

    const pushShockwave = (x: number, y: number, maxRadius: number, alpha: number, color: string) => {
      const pulses = pulsesRef.current;
      pulses.push({ x, y, radius: 8, maxRadius, alpha, color });
      if (pulses.length > 6) pulses.shift();
    };

    const buildCosmos = () => {
      const baseSpan = Math.min(width, height * 1.48);
      const nextMeteors: Meteor3D[] = [];

      for (let i = 0; i < meteorCount; i++) {
        const ringIndex = (i % 3) as 0 | 1 | 2;
        const cfg = RING_CONFIGS[ringIndex];

        const s1 = Math.sin(i * 12.9898 + 0.7) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const s2 = Math.sin(i * 78.233 + 2.1) * 43758.5453;
        const r2 = s2 - Math.floor(s2);

        const isComet = i === 8 || i === 31 || i === 57 || i === 81;
        const radius = baseSpan * cfg.rScale * (0.76 + r1 * 0.48);
        const tiltX = cfg.tiltX + (r2 - 0.5) * 0.12;
        const tiltZ = cfg.tiltZ + (r1 - 0.5) * 0.12;

        nextMeteors.push({
          ringIndex,
          angle: (i / meteorCount) * Math.PI * 2 + r1 * 0.9,
          angularSpeed: (0.2 + r2 * 0.44) * cfg.speedSign * (isComet ? 1.38 : 1),
          radius,
          radialOffset: (r2 - 0.5) * 48,
          yOffset: (r1 - 0.5) * 76,
          cosTX: Math.cos(tiltX),
          sinTX: Math.sin(tiltX),
          cosTZ: Math.cos(tiltZ),
          sinTZ: Math.sin(tiltZ),
          baseWidth: isComet ? 2.75 : 1.05 + r2 * 1.5,
          tailLen: isComet ? 0.34 : 0.11 + r1 * 0.18,
          color: isComet ? "#E0462E" : METEOR_COLORS[i % METEOR_COLORS.length],
          isComet,
          dispX: 0,
          dispY: 0,
          vx: 0,
          vy: 0,
        });
      }
      meteors = nextMeteors;

      const starCount = lowEnd ? 40 : 68;
      const nextStars: Array<{ x: number; y: number; r: number; a: number; depth: number }> = [];
      for (let i = 0; i < starCount; i++) {
        const s1 = Math.sin(i * 39.346 + 5.2) * 43758.5453;
        const s2 = Math.sin(i * 91.113 + 1.9) * 43758.5453;
        const tier = i % 3;
        nextStars.push({
          x: (s1 - Math.floor(s1)) * width,
          y: (s2 - Math.floor(s2)) * height,
          r: 0.75 + tier * 0.4,
          a: tier === 0 ? 0.11 : tier === 1 ? 0.19 : 0.28,
          depth: 0.5 + (i % 4) * 0.35,
        });
      }
      stars = nextStars;
    };

    const project3DInto = (
      x: number,
      y: number,
      z: number,
      cosYaw: number,
      sinYaw: number,
      cosPitch: number,
      sinPitch: number,
      cx: number,
      cy: number,
      fov: number,
      camZOffset: number
    ) => {
      const x1 = x * cosYaw - z * sinYaw;
      const z1 = x * sinYaw + z * cosYaw;

      const y2 = y * cosPitch - z1 * sinPitch;
      const z2 = y * sinPitch + z1 * cosPitch;

      const depth = Math.max(95, fov + z2 - camZOffset);
      const scale = fov / depth;
      projOut.sx = cx + x1 * scale;
      projOut.sy = cy + y2 * scale;
      projOut.scale = scale;
    };

    const ringOrbitPoint3DInto = (
      radius: number,
      yOffset: number,
      cosTX: number,
      sinTX: number,
      cosTZ: number,
      sinTZ: number,
      angle: number,
      expandMult: number
    ) => {
      const r = radius * expandMult;
      const lx = Math.cos(angle) * r;
      const lz = Math.sin(angle) * r;
      const ly = yOffset * expandMult;

      const y1 = ly * cosTX - lz * sinTX;
      const z1 = ly * sinTX + lz * cosTX;

      ringOut.x = lx * cosTZ - y1 * sinTZ;
      ringOut.y = lx * sinTZ + y1 * cosTZ;
      ringOut.z = z1;
    };

    const renderFrame = (timeSec: number, deltaMs: number) => {
      if (isCancelled || pausedRef.current || !activeRef.current) return;

      const dtSec = Math.min(0.05, Math.max(0.008, deltaMs / 1000));
      const dtNorm = dtSec * 60;

      // Sync trigger events from GSAP intro film & Astrolabe clicks
      const curDetonateTick = introCinemaRef?.current?.detonateTick ?? 0;
      if (curDetonateTick !== lastDetonateTick) {
        lastDetonateTick = curDetonateTick;
        if (!reducedMotion) {
          const minDim = Math.min(width, height);
          pushShockwave(width * 0.5, height * 0.5, minDim * 0.72, 0.94, "#2F6BF2");
          pushShockwave(width * 0.5, height * 0.5, minDim * 0.42, 0.85, "#E0462E");
          spawnRadialSparks(width * 0.5, height * 0.5, 30, 3.6);
        }
      }

      const pulse = constellationPulseRef?.current;
      if (pulse && pulse.tick !== lastConstellationPulseTick) {
        lastConstellationPulseTick = pulse.tick;
        if (!reducedMotion) {
          pushShockwave(pulse.x, pulse.y, Math.min(width, height) * 0.34, 0.85, "#2F6BF2");
          spawnRadialSparks(pulse.x, pulse.y, 14, 2.4);
        }
      }

      // Opening Cinema Acts I -> IV parameters
      const introP = reducedMotion ? 1 : clamp01(introCinemaRef?.current?.progress ?? 1);
      let galaxyScale = 1;
      let introCamZ = 0;
      let introPitch = 0;
      let introYaw = 0;
      let singularityGlow = 0;
      let warpFactor = 0;
      let introSpeedMult = 1;
      let ringReveal = 1;

      if (introP <= 0.34) {
        const u = introP / 0.34;
        galaxyScale = 0.22 + u * 0.05;
        introCamZ = -920;
        introPitch = 0.62;
        introYaw = -0.52;
        singularityGlow = u * 0.35;
        introSpeedMult = 1.35;
        ringReveal = 0.45;
      } else if (introP <= 0.45) {
        const q = (introP - 0.34) / 0.11;
        const qe = q * q * q;
        galaxyScale = 0.27 - qe * 0.23;
        introCamZ = -920;
        introPitch = 0.62;
        introYaw = -0.52;
        singularityGlow = 0.35 + q * 0.65;
        introSpeedMult = 1.35 + qe * 4.5;
        ringReveal = Math.max(0.1, 0.45 * (1 - q));
      } else if (introP <= 0.88) {
        const f = (introP - 0.45) / 0.43;
        const fe = 1 - Math.pow(1 - f, 3.2);
        galaxyScale = 0.04 + fe * 0.96 + Math.sin(f * Math.PI) * 0.14 * (1 - f);
        introCamZ = -920 * (1 - fe);
        introPitch = 0.62 * (1 - fe);
        introYaw = -0.52 * (1 - fe);
        singularityGlow = Math.max(0, 1 - f * 4.2);
        warpFactor = Math.sin(Math.min(1, f * 1.4) * Math.PI) * (1 - f);
        introSpeedMult = 1 + Math.pow(1 - f, 2.2) * 4.8;
        ringReveal = Math.min(1, 0.2 + f * 1.1);
      }

      const stage = Math.max(0, Math.min(2, cosmosStageRef?.current ?? 0));
      const exitP = clamp01(cosmosExitRef?.current ?? 0);
      const rawBlend = clamp01(sectorBlendRef?.current ?? 0);
      const sectorBlend = rawBlend * rawBlend * (3 - 2 * rawBlend);
      const pillarProg = Math.max(0, Math.min(3, sectorPillarRef?.current ?? 0));
      const burstOut = clamp01(sectorBurstRef?.current ?? 0);
      const sectorVis = sectorBlend * (1 - burstOut);

      const s01 = Math.min(1, stage);
      const ease01 = s01 * s01 * (3 - 2 * s01);
      const s12 = Math.max(0, stage - 1);
      const ease12 = s12 * s12 * (3 - 2 * s12);

      const globalAlpha =
        (1 - ease01 * 0.2 - ease12 * 0.36) * Math.max(0, 1 - exitP * 1.25);
      if (globalAlpha <= 0.01) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const scene2Hold = ease01 * (1 - ease12);
      const maxWayIdx = GALAXY_POV_WAYPOINTS.length - 1;
      const clampedProg = Math.max(0, Math.min(maxWayIdx, pillarProg));
      const pIdx0 = Math.floor(clampedProg);
      const pIdx1 = Math.min(maxWayIdx, pIdx0 + 1);
      const pFrac = clampedProg - pIdx0;
      const pSmooth = pFrac * pFrac * (3 - 2 * pFrac);
      const w0 = GALAXY_POV_WAYPOINTS[pIdx0];
      const w1 = GALAXY_POV_WAYPOINTS[pIdx1];
      const transitSin = Math.sin(pFrac * Math.PI);
      const transitWarp = scene2Hold * transitSin * transitSin;

      const povYaw = w0.yaw + (w1.yaw - w0.yaw) * pSmooth;
      const povPitch = w0.pitch + (w1.pitch - w0.pitch) * pSmooth;
      const povCoreX = w0.coreX + (w1.coreX - w0.coreX) * pSmooth;
      const povCoreY = w0.coreY + (w1.coreY - w0.coreY) * pSmooth;
      const povZoom = w0.zoom + (w1.zoom - w0.zoom) * pSmooth;
      const povCamZ = w0.camZ + (w1.camZ - w0.camZ) * pSmooth;

      const cx = width * 0.5 + scene2Hold * (povCoreX * width) + ease12 * width * 0.04;
      const cy = height * 0.5 + scene2Hold * (povCoreY * height) - ease12 * height * 0.03;
      const fov = Math.max(680, width * 0.74);

      const speedMult =
        introSpeedMult * (1 + transitWarp * 0.45 - ease01 * 0.25 - ease12 * 0.36);
      const expandMult =
        galaxyScale *
        (1 +
          scene2Hold * (povZoom - 1 - transitWarp * 0.22) -
          ease12 * 0.24 +
          exitP * 0.85);
      const camZOffset =
        introCamZ +
        scene2Hold * (povCamZ - transitWarp * 110) -
        ease12 * 95 +
        exitP * 180;

      const camYaw =
        introYaw +
        Math.sin(timeSec * 0.16) * 0.04 +
        scene2Hold * povYaw +
        ease12 * 0.62;
      const camPitch =
        introPitch +
        Math.cos(timeSec * 0.13) * 0.03 +
        scene2Hold * povPitch +
        ease12 * 0.38;
      const cosYaw = Math.cos(camYaw);
      const sinYaw = Math.sin(camYaw);
      const cosPitch = Math.cos(camPitch);
      const sinPitch = Math.sin(camPitch);

      const mx = pointerRef.current.x;
      const my = pointerRef.current.y;
      const pointerActive = pointerRef.current.active;
      const hoverRadius = 155;
      const hoverRadSq = hoverRadius * hoverRadius;

      // Smoothly lerp normalized (-1..1) pointer parallax shared 1:1 between Canvas and DOM star cards
      const targetPX = pointerActive
        ? Math.max(-1, Math.min(1, (mx - width * 0.5) / (width * 0.5)))
        : 0;
      const targetPY = pointerActive
        ? Math.max(-1, Math.min(1, (my - height * 0.5) / (height * 0.5)))
        : 0;
      smoothTiltRef.current.yaw += (targetPX - smoothTiltRef.current.yaw) * 0.085;
      smoothTiltRef.current.pitch += (targetPY - smoothTiltRef.current.pitch) * 0.085;
      if (pointerParallaxRef?.current) {
        pointerParallaxRef.current.x = smoothTiltRef.current.yaw;
        pointerParallaxRef.current.y = smoothTiltRef.current.pitch;
      }
      const parallaxX = smoothTiltRef.current.yaw;
      const parallaxY = smoothTiltRef.current.pitch;

      // 1. Background Starfield + 2-Axis Galactic Flight Parallax + Mid-Flight Transit Streaks
      const flyPush = 1 + ((introCamZ + 920) / 920) * 0.22;
      sampleSkyCameraInto(pillarProg, skyCamProjScratch);
      const shiftX = scene2Hold * skyCamProjScratch.x * width * 0.44;
      const shiftY = scene2Hold * skyCamProjScratch.y * height * 0.36;
      const starZoomX = flyPush + ease01 * 0.24;
      if (warpFactor > 0.015) {
        for (let i = 0; i < stars.length; i++) {
          const st = stars[i];
          const sx =
            cx +
            (st.x - width * 0.5) * (flyPush + ease01 * 0.24 * st.depth) -
            shiftX * st.depth -
            ease12 * 45 * st.depth;
          const sy =
            cy +
            (st.y - height * 0.5) * (flyPush + ease01 * 0.24 * st.depth) -
            shiftY * st.depth -
            ease12 * 22 * st.depth;
          const dx = sx - cx;
          const dy = sy - cy;
          const dist = Math.hypot(dx, dy) || 1;
          const streakLen = warpFactor * 52 * st.depth * Math.min(1.4, dist / (width * 0.24));
          ctx.strokeStyle = i % 3 === 0 ? "#F4F5F8" : "#9DB8FB";
          ctx.lineWidth = Math.max(0.8, st.r * 1.1);
          ctx.globalAlpha = Math.min(0.85, (st.a + warpFactor * 0.48) * globalAlpha);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + (dx / dist) * streakLen, sy + (dy / dist) * streakLen);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = "#C7D8FC";
        const starBaseScale = Math.max(0.35, globalAlpha);
        const sizeMult = 1 + ease01 * 0.22;
        for (let tier = 0; tier < 3; tier++) {
          const tierAlpha = tier === 0 ? 0.11 : tier === 1 ? 0.19 : 0.28;
          ctx.globalAlpha = tierAlpha * starBaseScale;
          ctx.beginPath();
          const sr = (0.75 + tier * 0.4) * sizeMult;
          const diam = sr * 2;
          for (let i = tier; i < stars.length; i += 3) {
            const st = stars[i];
            const zoomFactor = flyPush + (starZoomX - flyPush) * st.depth;
            const rawSx =
              cx +
              (st.x - width * 0.5) * zoomFactor -
              shiftX * st.depth -
              ease12 * 45 * st.depth;
            const rawSy =
              cy +
              (st.y - height * 0.5) * zoomFactor -
              shiftY * st.depth -
              ease12 * 22 * st.depth;
            const sx = ((rawSx % width) + width) % width;
            const sy = ((rawSy % height) + height) % height;
            ctx.rect(sx - sr, sy - sr, diam, diam);
          }
          ctx.fill();
        }

        if (transitWarp > 0.08 && !reducedMotion) {
          const sky0 = SECTOR_SKY_COORDS[pIdx0];
          const sky1 = SECTOR_SKY_COORDS[pIdx1];
          const vdx = (sky1.x - sky0.x) * width;
          const vdy = (sky1.y - sky0.y) * height;
          const vLen = Math.hypot(vdx, vdy) || 1;
          const trailUx = -vdx / vLen;
          const trailUy = -vdy / vLen;
          const streakMax = transitWarp * 46;

          ctx.strokeStyle = "#9DB8FB";
          ctx.lineWidth = 1.05;
          ctx.globalAlpha = transitWarp * 0.42 * starBaseScale;
          ctx.beginPath();
          for (let i = 0; i < stars.length; i += 3) {
            const st = stars[i];
            const zoomFactor = flyPush + (starZoomX - flyPush) * st.depth;
            const rawSx =
              cx +
              (st.x - width * 0.5) * zoomFactor -
              shiftX * st.depth -
              ease12 * 45 * st.depth;
            const rawSy =
              cy +
              (st.y - height * 0.5) * zoomFactor -
              shiftY * st.depth -
              ease12 * 22 * st.depth;
            const sx = ((rawSx % width) + width) % width;
            const sy = ((rawSy % height) + height) % height;
            const sl = streakMax * st.depth;
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx + trailUx * sl, sy + trailUy * sl);
          }
          ctx.stroke();
        }
      }

      // 2. Canvas Singularity Core & Gravitational Aperture Rings (Opening Acts I -> III)
      if (singularityGlow > 0.015) {
        const sgAlpha = Math.min(1, singularityGlow * 1.15);
        const outerRingR = Math.max(18, 125 * (1 - singularityGlow * 0.72));
        const innerRingR = Math.max(10, 72 * (1 - singularityGlow * 0.68));

        ctx.save();
        ctx.translate(cx, cy);

        // Counter-rotating tightening gravitational aperture rings
        ctx.save();
        ctx.rotate(timeSec * 0.9);
        ctx.strokeStyle = "#2F6BF2";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([16, 10, 4, 10]);
        ctx.globalAlpha = sgAlpha * 0.72;
        ctx.beginPath();
        ctx.arc(0, 0, outerRingR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.rotate(-timeSec * 1.25);
        ctx.strokeStyle = "#9DB8FB";
        ctx.lineWidth = 1.1;
        ctx.setLineDash([7, 11]);
        ctx.globalAlpha = sgAlpha * 0.64;
        ctx.beginPath();
        ctx.arc(0, 0, innerRingR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.setLineDash([]);

        // Concentric Singularity Core Glow (zero gradient allocations!)
        ctx.fillStyle = "#2F6BF2";
        ctx.globalAlpha = sgAlpha * 0.16;
        ctx.beginPath();
        ctx.arc(0, 0, 26 + sgAlpha * 24, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#E0462E";
        ctx.globalAlpha = sgAlpha * 0.85;
        ctx.beginPath();
        ctx.arc(0, 0, 5 + sgAlpha * 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#F4F5F8";
        ctx.globalAlpha = Math.min(1, sgAlpha * 0.96);
        ctx.beginPath();
        ctx.arc(0, 0, 2 + sgAlpha * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // 3. Shockwave Rings & Radial Sparks
      const pulses = pulsesRef.current;
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        pulse.radius += (pulse.maxRadius - pulse.radius) * 0.068 * dtNorm + 5.0 * dtNorm;
        pulse.alpha *= Math.pow(0.945, dtNorm);
        if (pulse.alpha < 0.012 || pulse.radius >= pulse.maxRadius) {
          pulses.splice(p, 1);
          continue;
        }
        ctx.strokeStyle = pulse.color;
        ctx.globalAlpha = pulse.alpha * 0.75 * globalAlpha;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
        ctx.stroke();

        if (pulse.radius > 28) {
          ctx.strokeStyle = "#C7D8FC";
          ctx.globalAlpha = pulse.alpha * 0.34 * globalAlpha;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.arc(pulse.x, pulse.y, pulse.radius * 0.84, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      const sparks = sparksRef.current;
      for (let s = sparks.length - 1; s >= 0; s--) {
        const sp = sparks[s];
        sp.x += sp.vx * dtNorm;
        sp.y += sp.vy * dtNorm;
        sp.vx *= Math.pow(0.93, dtNorm);
        sp.vy *= Math.pow(0.93, dtNorm);
        sp.alpha *= Math.pow(0.92, dtNorm);
        if (sp.alpha < 0.02) {
          sparks.splice(s, 1);
          continue;
        }
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = sp.alpha * globalAlpha;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Delicate 3D Orbital Guide Rings (One Continuous Universe)
      ctx.lineWidth = 1;
      for (let rIdx = 0; rIdx < RING_CONFIGS.length; rIdx++) {
        const cfg = RING_CONFIGS[rIdx];
        const ringRadius = Math.min(width, height * 1.48) * cfg.rScale;
        ctx.strokeStyle = rIdx === 1 ? "rgba(157,184,251,0.10)" : "rgba(47,107,242,0.13)";
        ctx.globalAlpha = globalAlpha * ringReveal * (1 - sectorVis * 0.25);
        ctx.beginPath();
        const segs = 64;
        for (let s = 0; s <= segs; s++) {
          const a = (s / segs) * Math.PI * 2;
          ringOrbitPoint3DInto(
            ringRadius,
            0,
            cfg.cosTX,
            cfg.sinTX,
            cfg.cosTZ,
            cfg.sinTZ,
            a,
            expandMult
          );
          project3DInto(
            ringOut.x,
            ringOut.y,
            ringOut.z,
            cosYaw,
            sinYaw,
            cosPitch,
            sinPitch,
            cx,
            cy,
            fov,
            camZOffset
          );
          if (s === 0) ctx.moveTo(projOut.sx, projOut.sy);
          else ctx.lineTo(projOut.sx, projOut.sy);
        }
        ctx.stroke();
      }

      // 5. True-3D Perspective Orbital Meteors (Always in the ONE Universe)
      ctx.lineCap = "round";

      for (let i = 0; i < meteors.length; i++) {
        const m = meteors[i];
        if (!reducedMotion) {
          m.angle += m.angularSpeed * dtSec * speedMult;
        }

        const dir = m.angularSpeed >= 0 ? 1 : -1;
        const mRadius = m.radius + m.radialOffset;
        ringOrbitPoint3DInto(
          mRadius,
          m.yOffset,
          m.cosTX,
          m.sinTX,
          m.cosTZ,
          m.sinTZ,
          m.angle,
          expandMult
        );
        project3DInto(
          ringOut.x,
          ringOut.y,
          ringOut.z,
          cosYaw,
          sinYaw,
          cosPitch,
          sinPitch,
          cx,
          cy,
          fov,
          camZOffset
        );

        const baseHeadX = projOut.sx;
        const baseHeadY = projOut.sy;
        const orbitScale = projOut.scale;

        if (orbitScale > 4.2) continue;

        const liveX = baseHeadX + m.dispX;
        const liveY = baseHeadY + m.dispY;

        // Smooth Per-Meteor Fluid Hover Deflection around cursor
        if (pointerActive) {
          const dx = liveX - mx;
          const dy = liveY - my;
          const distSq = dx * dx + dy * dy;
          if (distSq < hoverRadSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const strength = Math.pow(1 - dist / hoverRadius, 1.5);
            const nx = dx / dist;
            const ny = dy / dist;
            m.vx += (nx * 2.5 - ny * 1.1 * dir) * strength * dtNorm;
            m.vy += (ny * 2.5 + nx * 1.1 * dir) * strength * dtNorm;
          }
        }

        // Physical Shockwave Ripple impulse
        for (let p = 0; p < pulses.length; p++) {
          const pulse = pulses[p];
          const dx = liveX - pulse.x;
          const dy = liveY - pulse.y;
          const dist = Math.hypot(dx, dy);
          const band = Math.abs(dist - pulse.radius);
          if (band < 52 && dist > 1) {
            const waveForce = (1 - band / 52) * pulse.alpha * 7.2;
            m.vx += (dx / dist) * waveForce * dtNorm;
            m.vy += (dy / dist) * waveForce * dtNorm;
          }
        }

        // Elastic spring back
        m.vx += -m.dispX * 0.068 * dtNorm;
        m.vy += -m.dispY * 0.068 * dtNorm;
        m.vx *= Math.pow(0.86, dtNorm);
        m.vy *= Math.pow(0.86, dtNorm);
        m.dispX += m.vx * dtNorm;
        m.dispY += m.vy * dtNorm;

        const clampedScale = Math.min(2.2, Math.max(0.52, orbitScale));
        const depthAlpha = Math.max(0.16, Math.min(1, (clampedScale - 0.48) * 1.38));
        const trailSpan = m.tailLen * (1 + warpFactor * 1.45);

        ptsX[0] = liveX;
        ptsY[0] = liveY;

        for (let step = 1; step <= 2; step++) {
          const frac = step * 0.5;
          const a = m.angle - dir * trailSpan * frac;
          ringOrbitPoint3DInto(
            mRadius,
            m.yOffset,
            m.cosTX,
            m.sinTX,
            m.cosTZ,
            m.sinTZ,
            a,
            expandMult
          );
          project3DInto(
            ringOut.x,
            ringOut.y,
            ringOut.z,
            cosYaw,
            sinYaw,
            cosPitch,
            sinPitch,
            cx,
            cy,
            fov,
            camZOffset
          );
          const bendWeight = Math.pow(1 - frac, 1.3);
          ptsX[step] = projOut.sx + m.dispX * bendWeight;
          ptsY[step] = projOut.sy + m.dispY * bendWeight;
        }

        const baseStrokeW = Math.max(
          0.75,
          m.baseWidth * clampedScale * (1 + warpFactor * 0.4)
        );

        // Pass 1: Tapered vibrant mid/rear meteor tail (segment 1 -> 2)
        ctx.strokeStyle = m.isComet ? "#E0462E" : m.color;
        ctx.lineWidth = baseStrokeW * 0.72;
        ctx.globalAlpha = depthAlpha * (m.isComet ? 0.8 : 0.62) * globalAlpha;
        ctx.beginPath();
        ctx.moveTo(ptsX[1], ptsY[1]);
        ctx.lineTo(ptsX[2], ptsY[2]);
        ctx.stroke();

        // Pass 2: Incandescent leading head segment (segments 0..1)
        ctx.strokeStyle = m.isComet ? "#FF7B63" : "#F4F5F8";
        ctx.lineWidth = baseStrokeW * 1.1;
        ctx.globalAlpha = depthAlpha * (m.isComet ? 0.98 : 0.88) * globalAlpha;
        ctx.beginPath();
        ctx.moveTo(ptsX[0], ptsY[0]);
        ctx.lineTo(ptsX[1], ptsY[1]);
        ctx.stroke();

        if (m.isComet || clampedScale > 1.12) {
          const headR = Math.max(1.2, baseStrokeW * 0.72);
          ctx.fillStyle = m.isComet ? "#E0462E" : "#2F6BF2";
          ctx.globalAlpha = depthAlpha * 0.28 * globalAlpha;
          ctx.beginPath();
          ctx.arc(ptsX[0], ptsY[0], headR * 3.0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = m.isComet ? "#FFD7CE" : "#F4F5F8";
          ctx.globalAlpha = Math.min(1, depthAlpha * 0.95 * globalAlpha);
          ctx.beginPath();
          ctx.arc(ptsX[0], ptsY[0], headR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 6. Scene 2 — 4 Galactic Constellation Sectors inside ONE Universe (zero allocations)
      if (sectorVis > 0.015) {
        const hover = constellationHoverRef?.current;

        for (let sIdx = 0; sIdx < CONSTELLATION_SECTORS.length; sIdx++) {
          const d = sIdx - pillarProg;
          if (Math.abs(d) >= 1.35) continue;

          const spec = CONSTELLATION_SECTORS[sIdx];
          const count = spec.stars.length;
          let sumX = 0;
          let sumY = 0;
          let sectorFocus = 0;
          let sectorAlpha = 0;
          let sectorScale = 1;

          for (let i = 0; i < count; i++) {
            const st = spec.stars[i];
            projectConstellationStarInto(
              sIdx,
              st.nx,
              st.ny,
              st.depth,
              pillarProg,
              sectorBlend,
              burstOut,
              width,
              height,
              parallaxX,
              parallaxY,
              timeSec,
              reducedMotion,
              starProjScratch
            );
            starX[i] = starProjScratch.x;
            starY[i] = starProjScratch.y;
            starScale[i] = starProjScratch.scale;
            starAlpha[i] = starProjScratch.alpha;
            sumX += starProjScratch.x;
            sumY += starProjScratch.y;
            if (starProjScratch.focus > sectorFocus) sectorFocus = starProjScratch.focus;
            if (starProjScratch.alpha > sectorAlpha) sectorAlpha = starProjScratch.alpha;
            if (i === 0) sectorScale = starProjScratch.scale;
          }

          const secAlpha = sectorAlpha * globalAlpha;
          if (secAlpha <= 0.015) continue;

          const avgX = sumX / count;
          const avgY = sumY / count;

          // Soft 2-layer cosmic nebula glow behind the sector (zero radial gradient allocations)
          ctx.fillStyle = "#2F6BF2";
          ctx.globalAlpha = 0.055 * secAlpha;
          ctx.beginPath();
          ctx.arc(avgX, avgY, 185 * sectorScale, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#9DB8FB";
          ctx.globalAlpha = 0.032 * secAlpha;
          ctx.beginPath();
          ctx.arc(avgX, avgY, 92 * sectorScale, 0, Math.PI * 2);
          ctx.fill();

          // Decorative micro-stars & faint hairline rays tying the constellation into deep space
          ctx.strokeStyle = "rgba(157, 184, 251, 0.16)";
          ctx.lineWidth = 0.85;
          ctx.globalAlpha = secAlpha;
          ctx.beginPath();
          for (let mIdx = 0; mIdx < spec.microStars.length; mIdx++) {
            const ms = spec.microStars[mIdx];
            if (ms.connectTo === undefined || ms.connectTo >= count) continue;
            projectConstellationStarInto(
              sIdx,
              ms.nx,
              ms.ny,
              0.85,
              pillarProg,
              sectorBlend,
              burstOut,
              width,
              height,
              parallaxX,
              parallaxY,
              timeSec,
              reducedMotion,
              microProjScratch
            );
            ctx.moveTo(microProjScratch.x, microProjScratch.y);
            ctx.lineTo(starX[ms.connectTo], starY[ms.connectTo]);
          }
          ctx.stroke();

          ctx.fillStyle = "#DCE8FF";
          for (let mIdx = 0; mIdx < spec.microStars.length; mIdx++) {
            const ms = spec.microStars[mIdx];
            projectConstellationStarInto(
              sIdx,
              ms.nx,
              ms.ny,
              0.85,
              pillarProg,
              sectorBlend,
              burstOut,
              width,
              height,
              parallaxX,
              parallaxY,
              timeSec,
              reducedMotion,
              microProjScratch
            );
            const twinkle = reducedMotion
              ? 0.7
              : 0.45 + 0.45 * Math.sin(timeSec * 1.9 + ms.phase);
            ctx.globalAlpha = twinkle * secAlpha * 0.72;
            ctx.beginPath();
            ctx.arc(
              microProjScratch.x,
              microProjScratch.y,
              ms.r * microProjScratch.scale,
              0,
              Math.PI * 2
            );
            ctx.fill();
          }

          // Batched Secondary Constellation Edges
          ctx.strokeStyle = "rgba(157, 184, 251, 0.44)";
          ctx.lineWidth = 1.15;
          ctx.globalAlpha = secAlpha * 0.78;
          ctx.beginPath();
          for (let eIdx = 0; eIdx < spec.edges.length; eIdx++) {
            const [a, b, isPri] = spec.edges[eIdx];
            if (isPri) continue;
            ctx.moveTo(starX[a], starY[a]);
            ctx.lineTo(starX[b], starY[b]);
          }
          ctx.stroke();

          // Primary Constellation Bridge Edges (Glow + Crisp Core, zero save/restore)
          ctx.lineCap = "round";
          ctx.strokeStyle = "#2F6BF2";
          ctx.lineWidth = 4.5;
          ctx.globalAlpha = secAlpha * 0.34;
          ctx.beginPath();
          for (let eIdx = 0; eIdx < spec.edges.length; eIdx++) {
            const [a, b, isPri] = spec.edges[eIdx];
            if (!isPri) continue;
            ctx.moveTo(starX[a], starY[a]);
            ctx.lineTo(starX[b], starY[b]);
          }
          ctx.stroke();

          ctx.strokeStyle = "#F4F5F8";
          ctx.lineWidth = 1.6;
          ctx.globalAlpha = secAlpha * 0.86;
          ctx.beginPath();
          for (let eIdx = 0; eIdx < spec.edges.length; eIdx++) {
            const [a, b, isPri] = spec.edges[eIdx];
            if (!isPri) continue;
            ctx.moveTo(starX[a], starY[a]);
            ctx.lineTo(starX[b], starY[b]);
          }
          ctx.stroke();

          // Traveling starlight pulse along active primary bridges
          if (sectorFocus > 0.3 && !reducedMotion) {
            const pulseAlpha = Math.min(1, (sectorFocus - 0.3) / 0.4) * secAlpha;
            for (let eIdx = 0; eIdx < spec.edges.length; eIdx++) {
              const [a, b, isPri] = spec.edges[eIdx];
              if (!isPri) continue;
              const tp = (timeSec * 0.42 + sIdx * 0.27 + eIdx * 0.19) % 1;
              const px = starX[a] + (starX[b] - starX[a]) * tp;
              const py = starY[a] + (starY[b] - starY[a]) * tp;
              ctx.fillStyle = "#2F6BF2";
              ctx.globalAlpha = 0.34 * pulseAlpha;
              ctx.beginPath();
              ctx.arc(px, py, 4.8, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "#FFFFFF";
              ctx.globalAlpha = 0.94 * pulseAlpha;
              ctx.beginPath();
              ctx.arc(px, py, 2.1, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Star Anchor Glows & Subtle Cross-Glints
          for (let i = 0; i < count; i++) {
            const st = spec.stars[i];
            const sx = starX[i];
            const sy = starY[i];
            const sc = starScale[i];
            const isApproaching = sectorFocus < 0.45;
            if (!st.isPrimary && !isApproaching) continue;

            ctx.fillStyle = st.isPrimary ? "#2F6BF2" : "#9DB8FB";
            ctx.globalAlpha = (st.isPrimary ? 0.24 : 0.18) * secAlpha;
            ctx.beginPath();
            ctx.arc(sx, sy, (st.isPrimary ? 16 : 11) * sc, 0, Math.PI * 2);
            ctx.fill();

            const glintLen = (st.isPrimary ? 11 : 8) * sc;
            ctx.strokeStyle = "#F4F5F8";
            ctx.lineWidth = 1;
            ctx.globalAlpha = (isApproaching ? 0.72 : 0.44) * secAlpha;
            ctx.beginPath();
            ctx.moveTo(sx - glintLen, sy);
            ctx.lineTo(sx + glintLen, sy);
            ctx.moveTo(sx, sy - glintLen);
            ctx.lineTo(sx, sy + glintLen);
            ctx.stroke();
          }

          // Hover / Pinned Star Resonance (lights up connected edges & rotating reticle)
          if (
            hover &&
            hover.active &&
            hover.sectorIdx === sIdx &&
            hover.starIdx >= 0 &&
            hover.starIdx < count
          ) {
            const hIdx = hover.starIdx;
            const beamColor = hover.color || "#2F6BF2";
            const hx = starX[hIdx];
            const hy = starY[hIdx];
            const hScale = starScale[hIdx];

            ctx.lineCap = "round";
            for (let eIdx = 0; eIdx < spec.edges.length; eIdx++) {
              const [a, b] = spec.edges[eIdx];
              if (a !== hIdx && b !== hIdx) continue;
              const other = a === hIdx ? b : a;
              const ox = starX[other];
              const oy = starY[other];

              ctx.strokeStyle = beamColor;
              ctx.lineWidth = 3.2;
              ctx.globalAlpha = 0.48 * secAlpha;
              ctx.beginPath();
              ctx.moveTo(hx, hy);
              ctx.lineTo(ox, oy);
              ctx.stroke();

              ctx.strokeStyle = "#FFFFFF";
              ctx.lineWidth = 1.6;
              ctx.setLineDash([4, 6]);
              ctx.lineDashOffset = -timeSec * 28;
              ctx.globalAlpha = 0.92 * secAlpha;
              ctx.beginPath();
              ctx.moveTo(hx, hy);
              ctx.lineTo(ox, oy);
              ctx.stroke();
              ctx.setLineDash([]);

              if (!reducedMotion) {
                const tp = (timeSec * 1.15 + eIdx * 0.23) % 1;
                const px = hx + (ox - hx) * tp;
                const py = hy + (oy - hy) * tp;
                ctx.fillStyle = "#FFFFFF";
                ctx.globalAlpha = 0.96 * secAlpha;
                ctx.beginPath();
                ctx.arc(px, py, 2.4, 0, Math.PI * 2);
                ctx.fill();
              }
            }

            ctx.translate(hx, hy);
            ctx.rotate(timeSec * 0.95);
            ctx.strokeStyle = beamColor;
            ctx.lineWidth = 1.45;
            ctx.setLineDash([10, 7]);
            ctx.globalAlpha = 0.8 * secAlpha;
            ctx.beginPath();
            ctx.arc(0, 0, 40 * hScale, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.lineDashOffset = 0;
            ctx.setTransform(currentDpr, 0, 0, currentDpr, 0, 0);
          }
          ctx.lineCap = "butt";
        }
      }

      ctx.globalAlpha = 1;
    };

    const resize = () => {
      if (isCancelled) return;
      width = Math.max(320, container.clientWidth || window.innerWidth);
      height = Math.max(320, container.clientHeight || window.innerHeight);
      currentDpr = Math.min(window.devicePixelRatio || 1, lowEnd ? 1.25 : 1.5);

      canvas.width = width * currentDpr;
      canvas.height = height * currentDpr;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      ctx.setTransform(currentDpr, 0, 0, currentDpr, 0, 0);

      buildCosmos();
      if (reducedMotion) {
        renderFrame(0, 16);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.active = true;
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      if (pausedRef.current || !activeRef.current || reducedMotion) return;
      pushShockwave(e.clientX, e.clientY, Math.min(width, height) * 0.56, 0.72, "#2F6BF2");
      spawnRadialSparks(e.clientX, e.clientY, 12, 2.5);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("click", handleClick, { passive: true });

    resize();
    if (!reducedMotion) {
      gsap.ticker.add(renderFrame);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    return () => {
      isCancelled = true;
      if (!reducedMotion) {
        gsap.ticker.remove(renderFrame);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("click", handleClick);
      ro.disconnect();
    };
  }, [
    introCinemaRef,
    cosmosStageRef,
    cosmosExitRef,
    sectorBlendRef,
    sectorPillarRef,
    sectorBurstRef,
    constellationHoverRef,
    constellationPulseRef,
    pointerParallaxRef,
  ]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
