"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import {
  TECH_STACK_CARDS,
  TechStackLogo,
  type TechStackCardMeta,
} from "@/components/ui/TechStackIcons";
import {
  CONSTELLATION_SECTORS,
  projectConstellationStarInto,
  type ConstellationHoverState,
  type ConstellationProjOut,
  type ConstellationPulseState,
  type PointerParallaxState,
} from "@/components/canvas/HeroInkExplosionCanvas";

export interface CapabilityPillar {
  id: string;
  index: string;
  eyebrow: string;
  pillLabel: string;
  titleBold: string;
  titleItalic: string;
  summary: string;
  primaryIds: readonly string[];
  satelliteIds: readonly string[];
  principles: readonly string[];
}

export interface TechInspectorMeta {
  pillarIndex: 0 | 1 | 2 | 3;
  role: string;
  detail: string;
  projectContext: string;
  accent: string;
}

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: "web",
    index: "01",
    eyebrow: "WEB PLATFORMS",
    pillLabel: "Web",
    titleBold: "Web",
    titleItalic: "Development",
    summary:
      "Fullstack SSR platforms, modular design systems, and 60fps choreographed motion built for the modern web.",
    primaryIds: ["nextjs", "react"],
    satelliteIds: ["typescript", "vue", "vite", "tailwind"],
    principles: [
      "App Router server components & edge-ready routing",
      "Strict TypeScript contracts across UI & API layers",
      "GPU-disciplined ScrollTrigger motion systems",
    ],
  },
  {
    id: "mobile",
    index: "02",
    eyebrow: "MOBILE ENGINEERING",
    pillLabel: "Mobile",
    titleBold: "Mobile",
    titleItalic: "Apps",
    summary:
      "Native-feel Flutter applications engineered with custom widgets, clean state flows, and cross-platform parity.",
    primaryIds: ["flutter", "dart"],
    satelliteIds: ["firebase"],
    principles: [
      "60fps custom sliver & gesture-driven mobile interfaces",
      "Predictable reactive state cleanly isolated from UI",
      "Offline caching synced cleanly with realtime cloud APIs",
    ],
  },
  {
    id: "backend",
    index: "03",
    eyebrow: "BACKEND & APIS",
    pillLabel: "Backend",
    titleBold: "Backend",
    titleItalic: "& APIs",
    summary:
      "Pragmatic RESTful services, systems-grade Rust modules, and structured enterprise automation.",
    primaryIds: ["laravel", "rust"],
    satelliteIds: ["php", "python", "git"],
    principles: [
      "Clean MVC service boundaries & validated JSON contracts",
      "Memory-safe Rust tooling & high-throughput CLI workflows",
      "Role-based access & reproducible Git release pipelines",
    ],
  },
  {
    id: "database",
    index: "04",
    eyebrow: "DATABASE & CLOUD",
    pillLabel: "Data",
    titleBold: "Database",
    titleItalic: "& Cloud",
    summary:
      "Normalized relational schemas, containerized Docker runtimes, and managed Postgres/cloud infrastructure.",
    primaryIds: ["postgresql", "docker"],
    satelliteIds: ["supabase", "mysql", "firebase"],
    principles: [
      "Third-normal-form relational modeling before writing endpoints",
      "Reproducible Docker containers across dev & staging targets",
      "Managed Postgres auth, storage buckets & push pipelines",
    ],
  },
];

export const TECH_INSPECTOR_DATA: Record<string, TechInspectorMeta> = {
  nextjs: {
    pillarIndex: 0,
    role: "Fullstack SSR Framework",
    detail:
      "Primary web architecture engine powering App Router layouts, static optimization, and Vercel deployments.",
    projectContext: "Proof-Of-Grudge · StevBeq Portfolio",
    accent: "#F4F5F8",
  },
  react: {
    pillarIndex: 0,
    role: "Component & Canvas UI Runtime",
    detail:
      "Declarative interface composition paired seamlessly with imperative 60fps GSAP and Canvas 2D refs.",
    projectContext: "Proof-Of-Grudge · Schedule Flow KRS",
    accent: "#61DAFB",
  },
  typescript: {
    pillarIndex: 0,
    role: "End-to-End Type Safety",
    detail:
      "Strict static interfaces unifying component contracts, chain signatures, and API payloads.",
    projectContext: "Proof-Of-Grudge · near-polygraph",
    accent: "#3178C6",
  },
  vue: {
    pillarIndex: 0,
    role: "Reactive Web Tooling UI",
    detail:
      "Single-file component interfaces built for crisp developer dashboards and interactive course planners.",
    projectContext: "Schedule Flow KRS",
    accent: "#41B883",
  },
  vite: {
    pillarIndex: 0,
    role: "Fast Module Bundler",
    detail:
      "Instant ESM dev server and lean production builds powering Vue & experimental frontend tools.",
    projectContext: "Schedule Flow KRS",
    accent: "#FFD028",
  },
  tailwind: {
    pillarIndex: 0,
    role: "Design-Token Utility System",
    detail:
      "Precision editorial spacing, responsive grids, and monochrome-plus-cobalt tokens without CSS bloat.",
    projectContext: "All Web Platforms",
    accent: "#38BDF8",
  },
  flutter: {
    pillarIndex: 1,
    role: "Cross-Platform Mobile UI",
    detail:
      "Single-codebase iOS & Android applications delivering tactile custom scroll physics and native smoothness.",
    projectContext: "KwakTodo Mobile App",
    accent: "#54C5F8",
  },
  dart: {
    pillarIndex: 1,
    role: "Typed Mobile Core Language",
    detail:
      "Sound null-safe domain models and fast AOT-compiled reactive logic behind every Flutter widget tree.",
    projectContext: "KwakTodo Mobile App",
    accent: "#29B6F6",
  },
  firebase: {
    pillarIndex: 1,
    role: "Mobile Auth & Realtime Sync",
    detail:
      "Instant mobile synchronization, authentication flows, and cloud-backed task persistence.",
    projectContext: "KwakTodo Mobile App",
    accent: "#FFCA28",
  },
  laravel: {
    pillarIndex: 2,
    role: "Enterprise Backend Framework",
    detail:
      "Structured Eloquent models, migrations, and REST APIs driving healthcare and institutional operations.",
    projectContext: "PT. Indo Techno Medic Case Study",
    accent: "#FF2D20",
  },
  php: {
    pillarIndex: 2,
    role: "Server-Side Core Runtime",
    detail:
      "Dependable request handling, business rule validation, and tight integration with relational databases.",
    projectContext: "PT. Indo Techno Medic Case Study",
    accent: "#9DB8FB",
  },
  python: {
    pillarIndex: 2,
    role: "Automation & Data Scripting",
    detail:
      "Pragmatic data-processing scripts, algorithmic utilities, and rapid backend prototyping.",
    projectContext: "StevBeq Lab & Tooling",
    accent: "#FFD43B",
  },
  git: {
    pillarIndex: 2,
    role: "Version Control & Release Flow",
    detail:
      "Disciplined branching, clean commit scopes, and automated production pushes wired into Vercel.",
    projectContext: "All Repositories",
    accent: "#F05032",
  },
  postgresql: {
    pillarIndex: 3,
    role: "Primary Relational Engine",
    detail:
      "Strict foreign-key schemas, transactional integrity, and tuned SQL queries for multi-module apps.",
    projectContext: "PT. Indo Techno Medic · Web Systems",
    accent: "#60A5FA",
  },
  supabase: {
    pillarIndex: 3,
    role: "Managed Postgres & Auth Stack",
    detail:
      "Postgres row-level security, instant REST/realtime subscriptions, and storage without server ops overhead.",
    projectContext: "StevBeq Lab & Tooling",
    accent: "#3ECF8E",
  },
  mysql: {
    pillarIndex: 3,
    role: "Transactional SQL Database",
    detail:
      "High-reliability enterprise tables and indexed operational reporting paired cleanly with Laravel.",
    projectContext: "PT. Indo Techno Medic Case Study",
    accent: "#F29111",
  },
  rust: {
    pillarIndex: 2,
    role: "Systems & CLI Engine",
    detail:
      "Memory-safe high-throughput services, zero-overhead CLI utilities, and predictable systems performance.",
    projectContext: "StevBeq Lab & Tooling",
    accent: "#EA580C",
  },
  docker: {
    pillarIndex: 3,
    role: "Containerized Runtime",
    detail:
      "Reproducible multi-service dev containers, isolated Postgres instances, and consistent staging builds.",
    projectContext: "Backend Services · StevBeq Lab",
    accent: "#2496ED",
  },
};

// Right-sky origins centered on Sector 04 (Database & Cloud) for Scene 2 -> 3 ASCII scatter
export const ORBITAL_STACK_ORIGINS: ReadonlyArray<readonly [number, number]> = [
  [0.614, 0.377],
  [0.77, 0.388],
  [0.556, 0.578],
  [0.686, 0.679],
  [0.824, 0.59],
  [0.54, 0.24],
  [0.7, 0.22],
  [0.85, 0.3],
  [0.88, 0.52],
  [0.84, 0.76],
  [0.68, 0.8],
  [0.52, 0.74],
  [0.49, 0.48],
  [0.65, 0.52],
  [0.74, 0.28],
  [0.61, 0.72],
  [0.57, 0.34],
  [0.84, 0.46],
];

const TECH_BY_ID: Record<string, TechStackCardMeta> = Object.fromEntries(
  TECH_STACK_CARDS.map((card) => [card.id, card])
);

const PILLAR_MEMBER_SETS = CAPABILITY_PILLARS.map(
  (p) => new Set([...p.primaryIds, ...p.satelliteIds])
);

interface FluidTechStackLayerProps {
  activePillar: number;
  pillarProgressRef: React.RefObject<number>;
  sectorBlendRef: React.RefObject<number>;
  sectorBurstRef: React.RefObject<number>;
  constellationHoverRef: React.RefObject<ConstellationHoverState>;
  constellationPulseRef: React.RefObject<ConstellationPulseState>;
  pointerParallaxRef: React.RefObject<PointerParallaxState>;
  onSelectPillar?: (index: number) => void;
}

export function FluidTechStackLayer({
  activePillar,
  pillarProgressRef,
  sectorBlendRef,
  sectorBurstRef,
  constellationHoverRef,
  constellationPulseRef,
  pointerParallaxRef,
  onSelectPillar,
}: FluidTechStackLayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const orreryStageRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<Array<HTMLDivElement | null>>>(
    CONSTELLATION_SECTORS.map((s) => s.stars.map(() => null))
  );
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressDotRef = useRef<HTMLDivElement | null>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const hoveredIdRef = useRef<string | null>(null);
  const pinnedIdRef = useRef<string | null>(null);
  const starScreenCoordsRef = useRef<Array<Array<{ x: number; y: number }>>>(
    CONSTELLATION_SECTORS.map((s) => s.stars.map(() => ({ x: 0, y: 0 })))
  );

  useEffect(() => {
    hoveredIdRef.current = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    pinnedIdRef.current = pinnedId;
  }, [pinnedId]);

  const clampedIdx = Math.max(0, Math.min(CAPABILITY_PILLARS.length - 1, activePillar));
  const pillar = CAPABILITY_PILLARS[clampedIdx];
  const inspectId = hoveredId ?? pinnedId;
  const inspectTech = inspectId ? TECH_BY_ID[inspectId] : null;
  const inspectMeta = inspectId ? TECH_INSPECTOR_DATA[inspectId] : null;

  const pillarTechIds = [...pillar.primaryIds, ...pillar.satelliteIds];

  // Clear pinned selection gently when user scrolls across to a different sector
  useEffect(() => {
    if (pinnedId && !PILLAR_MEMBER_SETS[clampedIdx]?.has(pinnedId)) {
      setPinnedId(null);
    }
  }, [clampedIdx, pinnedId]);

  // 60fps Single-Source-of-Truth Constellation DOM projection synced with HeroInkExplosionCanvas
  useEffect(() => {
    const container = containerRef.current;
    const orreryStage = orreryStageRef.current;
    if (!container) return;

    const reducedMotion = prefersReducedMotion();
    let wasActive = false;
    let lastProg = -1;
    const hiddenSectors = [false, false, false, false];
    const nodeCache = CONSTELLATION_SECTORS.map((s) =>
      s.stars.map(() => ({
        vis: "hidden",
        ptr: "none",
        op: 0,
        z: -1,
        x: -9999,
        y: -9999,
        sc: -1,
      }))
    );
    const projScratch: ConstellationProjOut = { x: 0, y: 0, scale: 1, alpha: 1, focus: 0 };
    const metrics = {
      vpW: window.innerWidth,
      vpH: window.innerHeight,
      cLeft: 0,
      cTop: 0,
      oLeft: 0,
      oTop: 0,
      ready: false,
    };

    const measureMetrics = () => {
      const cRect = container.getBoundingClientRect();
      metrics.vpW = cRect.width || window.innerWidth;
      metrics.vpH = cRect.height || window.innerHeight;
      metrics.cLeft = cRect.left;
      metrics.cTop = cRect.top;
      if (orreryStage) {
        const oRect = orreryStage.getBoundingClientRect();
        metrics.oLeft = oRect.left;
        metrics.oTop = oRect.top;
      }
      metrics.ready = true;
    };

    const resizeObserver = new ResizeObserver(() => {
      metrics.ready = false;
    });
    resizeObserver.observe(container);
    if (orreryStage) resizeObserver.observe(orreryStage);

    const hideSectorNodes = (sIdx: number) => {
      if (hiddenSectors[sIdx]) return;
      const list = nodeRefs.current[sIdx];
      const cacheList = nodeCache[sIdx];
      if (list) {
        for (let i = 0; i < list.length; i++) {
          const el = list[i];
          const c = cacheList?.[i];
          if (el && (!c || c.vis !== "hidden" || c.ptr !== "none" || c.op !== 0)) {
            el.style.visibility = "hidden";
            el.style.opacity = "0";
            el.style.pointerEvents = "none";
            if (c) {
              c.vis = "hidden";
              c.ptr = "none";
              c.op = 0;
            }
          }
        }
      }
      hiddenSectors[sIdx] = true;
    };

    const tick = (timeSec: number) => {
      const rawBlend = Math.max(0, Math.min(1, sectorBlendRef.current ?? 0));
      const sectorBlend = rawBlend * rawBlend * (3 - 2 * rawBlend);
      const burstOut = Math.max(0, Math.min(1, sectorBurstRef.current ?? 0));
      const isScene2Active = sectorBlend >= 0.03 && burstOut < 0.98;

      if (!isScene2Active) {
        if (wasActive) {
          wasActive = false;
          lastProg = -1;
          for (let sIdx = 0; sIdx < CONSTELLATION_SECTORS.length; sIdx++) {
            hideSectorNodes(sIdx);
          }
          if (constellationHoverRef.current?.active) {
            constellationHoverRef.current.active = false;
            constellationHoverRef.current.starIdx = -1;
          }
          if (hoveredIdRef.current !== null) {
            hoveredIdRef.current = null;
            setHoveredId(null);
          }
        }
        return;
      }

      // Measure BEFORE any style writes in this tick, only on entering Scene 2 or after resize
      if (!wasActive || !metrics.ready) {
        measureMetrics();
        wasActive = true;
      }

      const prog = Math.max(
        0,
        Math.min(CAPABILITY_PILLARS.length - 1, pillarProgressRef.current ?? 0)
      );

      if (Math.abs(prog - lastProg) > 0.0005) {
        lastProg = prog;
        const railFrac = Math.max(0.02, prog / (CAPABILITY_PILLARS.length - 1));
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${railFrac.toFixed(4)})`;
        }
        if (progressDotRef.current) {
          progressDotRef.current.style.transform = `translate3d(${(
            (prog / (CAPABILITY_PILLARS.length - 1)) *
            100
          ).toFixed(2)}%, 0, 0)`;
        }
      }

      const activeSectorIdx = Math.max(
        0,
        Math.min(CONSTELLATION_SECTORS.length - 1, Math.round(prog))
      );
      const activeTargetId = hoveredIdRef.current ?? pinnedIdRef.current;
      let activeHoverMatched = false;

      if (metrics.vpW >= 768 && orreryStage) {
        const vpW = metrics.vpW;
        const vpH = metrics.vpH;
        const pX = pointerParallaxRef.current?.x ?? 0;
        const pY = pointerParallaxRef.current?.y ?? 0;

        for (let sIdx = 0; sIdx < CONSTELLATION_SECTORS.length; sIdx++) {
          const absD = Math.abs(sIdx - prog);
          if (absD >= 0.92) {
            hideSectorNodes(sIdx);
            continue;
          }

          hiddenSectors[sIdx] = false;
          const spec = CONSTELLATION_SECTORS[sIdx];
          const elList = nodeRefs.current[sIdx];
          const coordList = starScreenCoordsRef.current[sIdx];
          const cacheList = nodeCache[sIdx];

          for (let starIdx = 0; starIdx < spec.stars.length; starIdx++) {
            const st = spec.stars[starIdx];
            const el = elList?.[starIdx];
            if (!el) continue;

            projectConstellationStarInto(
              sIdx,
              st.nx,
              st.ny,
              st.depth,
              prog,
              sectorBlend,
              burstOut,
              vpW,
              vpH,
              pX,
              pY,
              timeSec,
              reducedMotion,
              projScratch
            );

            if (coordList?.[starIdx]) {
              coordList[starIdx].x = projScratch.x;
              coordList[starIdx].y = projScratch.y;
            }

            const isFocused = sIdx === activeSectorIdx && st.techId === activeTargetId;
            const localX = metrics.cLeft + projScratch.x - metrics.oLeft;
            const localY = metrics.cTop + projScratch.y - metrics.oTop;
            const cardScale = projScratch.scale * (isFocused ? 1.1 : 1);
            const focusOpacity = isFocused
              ? Math.max(0.95, projScratch.alpha)
              : projScratch.focus * projScratch.alpha * 1.18;
            const clampedOp = Math.max(0, Math.min(1, focusOpacity));
            const c = cacheList[starIdx];

            if (clampedOp <= 0.02) {
              if (c.vis !== "hidden" || c.ptr !== "none" || c.op !== 0) {
                el.style.visibility = "hidden";
                el.style.opacity = "0";
                el.style.pointerEvents = "none";
                c.vis = "hidden";
                c.ptr = "none";
                c.op = 0;
              }
            } else {
              const targetPtr =
                projScratch.focus > 0.35 && burstOut < 0.45 ? "auto" : "none";
              const targetZ = isFocused
                ? 60
                : Math.round(projScratch.focus * 30 + (st.isPrimary ? 10 : 0));

              if (c.vis !== "visible") {
                el.style.visibility = "visible";
                c.vis = "visible";
              }
              if (c.ptr !== targetPtr) {
                el.style.pointerEvents = targetPtr;
                c.ptr = targetPtr;
              }
              if (c.z !== targetZ) {
                el.style.zIndex = String(targetZ);
                c.z = targetZ;
              }
              if (Math.abs(clampedOp - c.op) > 0.005 || (clampedOp === 1 && c.op !== 1)) {
                el.style.opacity = clampedOp.toFixed(3);
                c.op = clampedOp;
              }
              if (
                Math.abs(localX - c.x) > 0.08 ||
                Math.abs(localY - c.y) > 0.08 ||
                Math.abs(cardScale - c.sc) > 0.002
              ) {
                el.style.transform = `translate3d(${localX.toFixed(2)}px, ${localY.toFixed(
                  2
                )}px, 0) translate(-50%, -50%) scale(${cardScale.toFixed(3)})`;
                c.x = localX;
                c.y = localY;
                c.sc = cardScale;
              }
            }

            if (isFocused && constellationHoverRef.current) {
              const meta = TECH_INSPECTOR_DATA[st.techId];
              constellationHoverRef.current.active = true;
              constellationHoverRef.current.sectorIdx = sIdx;
              constellationHoverRef.current.starIdx = starIdx;
              constellationHoverRef.current.color = meta?.accent || "#2F6BF2";
              activeHoverMatched = true;
            }
          }
        }
      } else {
        for (let sIdx = 0; sIdx < CONSTELLATION_SECTORS.length; sIdx++) {
          hideSectorNodes(sIdx);
        }
        if (activeTargetId) {
          const spec = CONSTELLATION_SECTORS[activeSectorIdx];
          const foundIdx = spec.stars.findIndex((s) => s.techId === activeTargetId);
          if (foundIdx >= 0 && constellationHoverRef.current) {
            const meta = TECH_INSPECTOR_DATA[activeTargetId];
            constellationHoverRef.current.active = true;
            constellationHoverRef.current.sectorIdx = activeSectorIdx;
            constellationHoverRef.current.starIdx = foundIdx;
            constellationHoverRef.current.color = meta?.accent || "#2F6BF2";
            activeHoverMatched = true;
          }
        }
      }

      if (!activeHoverMatched && constellationHoverRef.current) {
        constellationHoverRef.current.active = false;
        constellationHoverRef.current.starIdx = -1;
      }
    };

    gsap.ticker.add(tick);
    tick(0);

    return () => {
      gsap.ticker.remove(tick);
      resizeObserver.disconnect();
    };
  }, [
    pillarProgressRef,
    sectorBlendRef,
    sectorBurstRef,
    constellationHoverRef,
    pointerParallaxRef,
  ]);

  const handleStarClick = (sectorIdx: number, starIdx: number, tech: TechStackCardMeta) => {
    const coord = starScreenCoordsRef.current[sectorIdx]?.[starIdx];
    if (constellationPulseRef.current && coord) {
      constellationPulseRef.current.x = coord.x;
      constellationPulseRef.current.y = coord.y;
      constellationPulseRef.current.tick += 1;
    }
    setPinnedId((prev) => (prev === tech.id ? null : tech.id));
    if (sectorIdx !== clampedIdx) {
      onSelectPillar?.(sectorIdx);
    }
  };

  return (
    <div
      ref={containerRef}
      className="tech-cards-stage pointer-events-none absolute inset-0 z-20 opacity-0"
    >
      {/* Left Architectural Panel & Interactive Tech Node Dossier */}
      <div className="mx-auto flex h-full w-full max-w-7xl items-center px-6 pt-16 pb-10 sm:px-10">
        <div className="scene2-editorial pointer-events-none relative z-30 w-full max-w-xl opacity-0 md:w-[43%]">
          <div key={pillar.id} className="l2-tab-enter">
            <h2 className="font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-[#F4F5F8] sm:text-5xl lg:text-[3.35rem]">
              {pillar.titleBold}{" "}
              <span className="font-serif-italic font-normal text-[#2F6BF2]">
                {pillar.titleItalic}
              </span>
              .
            </h2>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#94A3B8] sm:text-[15px]">
              {pillar.summary}
            </p>
          </div>

          {/* Dual-Mode Architectural Readout: Live Tech Node Dossier OR 3 Concise Principles */}
          <div className="mt-5 min-h-[208px] border-t border-white/10 pt-4">
            {inspectTech && inspectMeta ? (
              <div
                key={inspectTech.id}
                className="l2-tab-enter rounded-2xl border border-[#2F6BF2]/45 bg-[#0B1326]/80 p-4 backdrop-blur-xl shadow-[0_14px_40px_rgba(47,107,242,0.18)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#101B36]">
                      <TechStackLogo id={inspectTech.id} className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-lg font-bold leading-tight text-[#F4F5F8]">
                          {inspectTech.name}
                        </h3>
                        <span className="rounded-full border border-white/15 bg-white/[0.05] px-2 py-0.5 font-mono text-[9px] tracking-wider text-[#9DB8FB] uppercase">
                          {inspectTech.category}
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-[10px] tracking-wider text-white/60 uppercase">
                        {inspectMeta.role}
                      </p>
                    </div>
                  </div>

                  {pinnedId === inspectTech.id && (
                    <button
                      type="button"
                      onClick={() => setPinnedId(null)}
                      aria-label="Clear selected tech dossier"
                      className="cursor-pointer rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px] text-white/60 transition hover:border-white/30 hover:text-white"
                    >
                      ×
                    </button>
                  )}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#C7D8FC]/90 sm:text-[13px]">
                  {inspectMeta.detail}
                </p>

                <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-2.5 font-mono text-[10px] tracking-wider text-[#9DB8FB] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E0462E]" />
                  <span>SHIPPED IN · {inspectMeta.projectContext}</span>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {pillar.principles.map((line) => (
                  <div
                    key={line}
                    className="flex items-center gap-3 border-b border-white/[0.06] pb-2 last:border-b-0 last:pb-0"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2F6BF2]" />
                    <span className="text-xs leading-snug text-white/80 sm:text-[13px]">
                      {line}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Architectural Hairline Scrubber Rail */}
          <div className="mt-5 max-w-md">
            <div className="relative h-px w-full bg-white/15">
              <div
                ref={progressBarRef}
                className="h-[2px] -top-[0.5px] w-full origin-left bg-[#2F6BF2]"
                style={{ transform: "scaleX(0.02)" }}
              />
              <div
                ref={progressDotRef}
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"
                style={{ transform: "translate3d(0%, 0, 0)" }}
              >
                <span className="block h-2 w-2 -translate-x-1/2 rounded-full bg-[#E0462E] shadow-[0_0_10px_#E0462E]" />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              {CAPABILITY_PILLARS.map((item, idx) => {
                const isActive = idx === clampedIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setPinnedId(null);
                      onSelectPillar?.(idx);
                    }}
                    className={`cursor-pointer border-b pb-1 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors duration-75 ${
                      isActive
                        ? "border-[#2F6BF2] font-bold text-[#F4F5F8]"
                        : "border-transparent text-white/45 hover:text-white/80"
                    }`}
                  >
                    {item.pillLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile: Tap-to-Inspect Tech Strip */}
          <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1 md:hidden">
            {pillarTechIds.map((id) => {
              const tech = TECH_BY_ID[id];
              if (!tech) return null;
              const selected = pinnedId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPinnedId((prev) => (prev === id ? null : id))}
                  className={`flex h-14 w-14 shrink-0 cursor-pointer flex-col items-center justify-center rounded-2xl border p-1 backdrop-blur-md transition ${
                    selected
                      ? "border-[#2F6BF2] bg-[#132244]/90"
                      : "border-white/[0.12] bg-[#0B1326]/78"
                  }`}
                >
                  <TechStackLogo id={tech.id} className="h-5 w-5" />
                  <span className="mt-1 truncate font-mono text-[8px] font-semibold text-white/85">
                    {tech.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Right Stage: Interactive 4-Sector Constellation Star Nodes synced with HeroInkExplosionCanvas */}
      <div
        ref={orreryStageRef}
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 100%)",
        }}
        className="orrery-stage pointer-events-none absolute inset-y-0 right-0 left-[44%] hidden overflow-hidden md:block"
      >
        {CONSTELLATION_SECTORS.map((sector, sectorIdx) => {
          const isCurrentSector = sectorIdx === clampedIdx;
          return sector.stars.map((star, starIdx) => {
            const tech = TECH_BY_ID[star.techId];
            if (!tech) return null;
            const meta = TECH_INSPECTOR_DATA[tech.id];
            const isFocused = isCurrentSector && (hoveredId === tech.id || pinnedId === tech.id);
            const sizeClasses = star.isPrimary
              ? "h-[68px] w-[68px] lg:h-[74px] lg:w-[74px]"
              : "h-[60px] w-[60px] lg:h-[64px] lg:w-[64px]";
            const cardTint = isFocused
              ? "border-[#9DB8FB] bg-[#142857]/96 shadow-[0_0_18px_rgba(47,107,242,0.42)]"
              : star.isPrimary
              ? "border-[#7EA6F8] bg-[#101F42]/94 shadow-[0_0_12px_rgba(47,107,242,0.24),inset_0_1px_0_rgba(255,255,255,0.2)]"
              : "border-[#2F6BF2]/45 bg-[#0B1326]/90 shadow-[0_0_8px_rgba(47,107,242,0.14)] hover:border-[#7EA6F8] hover:bg-[#101F42]/95";

            return (
              <div
                key={`${sector.id}-${tech.id}`}
                ref={(el) => {
                  if (!nodeRefs.current[sectorIdx]) nodeRefs.current[sectorIdx] = [];
                  nodeRefs.current[sectorIdx][starIdx] = el;
                }}
                style={{ visibility: "hidden", opacity: 0, pointerEvents: "none" }}
                className="absolute top-0 left-0 will-change-transform"
              >
                <button
                  type="button"
                  onMouseEnter={() => {
                    if (isCurrentSector) setHoveredId(tech.id);
                  }}
                  onMouseLeave={() => {
                    if (isCurrentSector) setHoveredId((cur) => (cur === tech.id ? null : cur));
                  }}
                  onClick={() => handleStarClick(sectorIdx, starIdx, tech)}
                  title={`${tech.name} — ${meta?.role ?? tech.category}`}
                  className={`relative flex cursor-pointer flex-col items-center justify-center rounded-[18px] border p-1.5 transition-colors duration-200 ${sizeClasses} ${cardTint}`}
                >
                  {star.isPrimary && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -top-1 -right-1 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#2F6BF2] ring-2 ring-[#0B0D12] shadow-[0_0_8px_#60A5FA]"
                    >
                      <span className="h-1 w-1 rounded-full bg-white" />
                    </span>
                  )}
                  <TechStackLogo
                    id={tech.id}
                    className={star.isPrimary ? "h-6 w-6 lg:h-7 lg:w-7" : "h-5 w-5 lg:h-6 lg:w-6"}
                  />
                  <span className="mt-1 truncate font-mono text-[8px] font-semibold tracking-tight text-white">
                    {tech.name}
                  </span>
                </button>
              </div>
            );
          });
        })}
      </div>
    </div>
  );
}
