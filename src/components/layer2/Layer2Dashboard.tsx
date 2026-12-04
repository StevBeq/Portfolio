"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Home,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  Search,
  Smartphone,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  STEVBEQ_EDUCATION,
  STEVBEQ_EXPERIENCE,
  STEVBEQ_PROFILE,
  STEVBEQ_PROJECTS,
  type ProjectItem,
} from "@/data/stevbeq";
import { usePortfolioLayer } from "@/components/providers/SmoothScrollProvider";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { TechStackLogo } from "@/components/ui/TechStackIcons";

type DashboardTab = "overview" | "projects" | "experience" | "stack";
type StackFilter = "all" | "frontend-mobile" | "backend-db" | "cloud-tools";
type ProjectFilter = "all" | "web" | "mobile" | "tooling";
type ModalTab = "overview" | "challenge" | "architecture";

const WHATSAPP_URL = "https://wa.me/6287739280104";
const PROJECTS_PER_PAGE = 4;

interface StackCardItem {
  id: string;
  name: string;
  category: string;
  group: Exclude<StackFilter, "all">;
  role: string;
  accentHex: string;
  tintBg: string;
  description: string;
  usedIn: string[];
}

const RICH_TECH_STACK: StackCardItem[] = [
  {
    id: "nextjs",
    name: "Next.js",
    category: "Web",
    group: "frontend-mobile",
    role: "App Router & SSR",
    accentHex: "#0F172A",
    tintBg: "bg-slate-900/[0.06]",
    description:
      "Primary React meta-framework for SEO-ready, static-optimized web platforms and API routes.",
    usedIn: ["Proof-Of-Grudge", "StevBeq Portfolio"],
  },
  {
    id: "react",
    name: "React",
    category: "Web",
    group: "frontend-mobile",
    role: "Interactive UI Core",
    accentHex: "#06B6D4",
    tintBg: "bg-cyan-500/[0.08]",
    description:
      "Component-driven interfaces, hooks architecture, and state-synchronized interactive views.",
    usedIn: ["Proof-Of-Grudge", "StevBeq Lab", "Portfolio"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Language",
    group: "frontend-mobile",
    role: "Strict Type Safety",
    accentHex: "#3178C6",
    tintBg: "bg-blue-600/[0.08]",
    description:
      "End-to-end static typing across frontend UI components, data schemas, and tooling.",
    usedIn: ["Proof-Of-Grudge", "StevBeq Lab", "Portfolio"],
  },
  {
    id: "flutter",
    name: "Flutter",
    category: "Mobile",
    group: "frontend-mobile",
    role: "Cross-Platform Apps",
    accentHex: "#0EA5E9",
    tintBg: "bg-sky-500/[0.09]",
    description:
      "Single-codebase Android & iOS mobile apps engineered for smooth 60fps tactile gestures.",
    usedIn: ["KwakTodo"],
  },
  {
    id: "dart",
    name: "Dart",
    category: "Mobile",
    group: "frontend-mobile",
    role: "Reactive Mobile Logic",
    accentHex: "#0284C7",
    tintBg: "bg-sky-600/[0.08]",
    description:
      "Typed asynchronous logic, clean reactive streams, and widget trees powering Flutter builds.",
    usedIn: ["KwakTodo"],
  },
  {
    id: "vue",
    name: "Vue",
    category: "Web",
    group: "frontend-mobile",
    role: "Reactive Web Views",
    accentHex: "#10B981",
    tintBg: "bg-emerald-500/[0.08]",
    description:
      "Lightweight reactive single-page web interfaces and rapid front-end scheduling tooling.",
    usedIn: ["StevBeq Lab & Tooling"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Styling",
    group: "frontend-mobile",
    role: "Design System UI",
    accentHex: "#38BDF8",
    tintBg: "bg-sky-400/[0.09]",
    description:
      "Precision utility styling, token consistency, and responsive multi-breakpoint grids.",
    usedIn: ["Proof-Of-Grudge", "Enterprise Web", "Portfolio"],
  },
  {
    id: "laravel",
    name: "Laravel",
    category: "Backend",
    group: "backend-db",
    role: "MVC & APIs",
    accentHex: "#EF4444",
    tintBg: "bg-rose-500/[0.08]",
    description:
      "Structured fullstack MVC backend, role permissions, Eloquent ORM, and operational dashboards.",
    usedIn: ["PT. Indo Techno Medic"],
  },
  {
    id: "php",
    name: "PHP",
    category: "Backend",
    group: "backend-db",
    role: "Server-Side Core",
    accentHex: "#6366F1",
    tintBg: "bg-indigo-500/[0.08]",
    description:
      "Dependable server-side business logic, REST endpoints, and enterprise healthcare modules.",
    usedIn: ["PT. Indo Techno Medic"],
  },
  {
    id: "python",
    name: "Python",
    category: "Scripting",
    group: "backend-db",
    role: "Scripts & Tools",
    accentHex: "#EAB308",
    tintBg: "bg-amber-500/[0.09]",
    description:
      "Backend scripting, automated verification utilities, and rapid technical prototypes.",
    usedIn: ["StevBeq Lab & Tooling"],
  },
  {
    id: "rust",
    name: "Rust",
    category: "Systems",
    group: "backend-db",
    role: "Systems & CLI",
    accentHex: "#EA580C",
    tintBg: "bg-orange-500/[0.09]",
    description:
      "Memory-safe systems code, high-speed CLI tooling, and WebAssembly-ready compute primitives.",
    usedIn: ["StevBeq Lab & Tooling"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Database",
    group: "backend-db",
    role: "Relational SQL",
    accentHex: "#2563EB",
    tintBg: "bg-blue-600/[0.08]",
    description:
      "Normalized third-normal-form schemas, targeted indexing, and transactional SQL queries.",
    usedIn: ["PT. Indo Techno Medic", "Supabase"],
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Database",
    group: "backend-db",
    role: "SQL Database",
    accentHex: "#F59E0B",
    tintBg: "bg-amber-500/[0.09]",
    description:
      "Production relational database storage and indexed query optimization for web systems.",
    usedIn: ["PT. Indo Techno Medic"],
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "Cloud",
    group: "cloud-tools",
    role: "Postgres & Auth",
    accentHex: "#10B981",
    tintBg: "bg-emerald-500/[0.09]",
    description:
      "Instant Postgres backends, row-level security policies, and realtime subscriptions.",
    usedIn: ["StevBeq Lab & Tooling"],
  },
  {
    id: "firebase",
    name: "Firebase",
    category: "Cloud",
    group: "cloud-tools",
    role: "Mobile Sync",
    accentHex: "#F59E0B",
    tintBg: "bg-amber-400/[0.10]",
    description:
      "Cloud document sync and streamlined authentication tailored for Flutter mobile builds.",
    usedIn: ["KwakTodo"],
  },
  {
    id: "docker",
    name: "Docker",
    category: "Cloud",
    group: "cloud-tools",
    role: "Containers",
    accentHex: "#2496ED",
    tintBg: "bg-sky-500/[0.09]",
    description:
      "Deterministic service containers, isolated database runners, and parity across dev/staging environments.",
    usedIn: ["Backend Services", "StevBeq Lab"],
  },
  {
    id: "vite",
    name: "Vite",
    category: "Build Tool",
    group: "cloud-tools",
    role: "Fast Bundler",
    accentHex: "#8B5CF6",
    tintBg: "bg-violet-500/[0.08]",
    description:
      "Instant local HMR feedback and lean ES module production builds for SPA interfaces.",
    usedIn: ["StevBeq Lab & Tooling"],
  },
  {
    id: "git",
    name: "Git & GitHub",
    category: "Workflow",
    group: "cloud-tools",
    role: "Version Control",
    accentHex: "#EA580C",
    tintBg: "bg-orange-500/[0.08]",
    description:
      "Clean branching scopes, reproducible releases, and automated Vercel deployment pipelines.",
    usedIn: ["All Repositories"],
  },
];

const CORE_CAPABILITIES: ReadonlyArray<{
  title: string;
  detail: string;
  logoId: string;
  filter: Exclude<StackFilter, "all">;
}> = [
  {
    title: "Fullstack Web",
    detail: "Next.js · React · TS",
    logoId: "nextjs",
    filter: "frontend-mobile",
  },
  {
    title: "Mobile Apps",
    detail: "Flutter · Dart",
    logoId: "flutter",
    filter: "frontend-mobile",
  },
  {
    title: "Backend & APIs",
    detail: "Laravel · PHP · Rust",
    logoId: "laravel",
    filter: "backend-db",
  },
  {
    title: "SQL & Cloud",
    detail: "PostgreSQL · Docker · Supabase",
    logoId: "postgresql",
    filter: "cloud-tools",
  },
];

const TAB_TITLES: Record<DashboardTab, string> = {
  overview: "Overview",
  projects: "Projects",
  experience: "History",
  stack: "Tech Stack",
};

const QUICK_HIGHLIGHTS = [
  {
    id: "ukdw-current",
    badge: "S1",
    badgeClass: "bg-[#1673F5]",
    title: "UKDW Yogyakarta",
    subtitle: "S1 Information Systems · Sem 5",
    isCurrent: true,
  },
  {
    id: "itm-exp",
    badge: "IT",
    badgeClass: "bg-slate-800",
    title: "PT. Indo Techno Medic",
    subtitle: "Fullstack Programmer · 4 Mos",
    isCurrent: false,
  },
  {
    id: "uty-prev",
    badge: "D3",
    badgeClass: "bg-indigo-600",
    title: "UTY Yogyakarta",
    subtitle: "D3 Information Systems · 2026",
    isCurrent: false,
  },
] as const;

function getProjectCategoryBadge(project: ProjectItem) {
  if (project.previewType === "mobile") return "Mobile App";
  if (project.category.toLowerCase().includes("tooling")) return "Web Tooling";
  if (project.category.toLowerCase().includes("enterprise")) return "Enterprise Web";
  return "Web App";
}

function getProjectMonogram(project: ProjectItem) {
  if (project.id === "proof-of-grudge") return { code: "PG", bg: "bg-[#1673F5] text-white" };
  if (project.id === "kwaktodo") return { code: "KT", bg: "bg-emerald-600 text-white" };
  if (project.id === "indo-techno-medic") return { code: "IT", bg: "bg-indigo-600 text-white" };
  return { code: "SB", bg: "bg-slate-800 text-white" };
}

function LoopingCoderCompanion() {
  return (
    <div className="mt-auto rounded-2xl border border-white/50 bg-white/25 px-3 py-2 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-2">
        <svg
          viewBox="0 0 210 66"
          className="h-[54px] w-full overflow-visible"
          aria-hidden
        >
          {/* Floating Star Sparkle */}
          <path
            d="M190 10 L192.5 16 L198 18 L192.5 20 L190 26 L187.5 20 L182 18 L187.5 16 Z"
            fill="#FDE047"
            stroke="#0F172A"
            strokeWidth="1.4"
            strokeLinejoin="round"
            className="l2-spark-float"
          />

          {/* Subtle Desk Horizon Line */}
          <line
            x1="14"
            y1="61"
            x2="196"
            y2="61"
            stroke="#FFFFFF"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Rubber-Hose Bobbing Coder Character Behind Desk */}
          <g className="l2-mascot-bob">
            {/* Rounded Torso */}
            <path
              d="M52 60 C52 44, 88 44, 88 60 Z"
              fill="#1673F5"
              stroke="#0F172A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Friendly Round Head */}
            <circle
              cx="70"
              cy="28"
              r="14.5"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="2.2"
            />
            {/* Stylized Dark Hair Cap */}
            <path
              d="M56.5 24 C57 13, 83 12, 84 24 C79 20, 62 20, 56.5 24 Z"
              fill="#0F172A"
            />
            {/* Blinking Expressive Eyes */}
            <g className="l2-mascot-blink">
              <circle cx="65" cy="27.5" r="1.9" fill="#0F172A" />
              <circle cx="75" cy="27.5" r="1.9" fill="#0F172A" />
            </g>
            {/* Smile */}
            <path
              d="M66.5 32.5 Q70 35.5 73.5 32.5"
              fill="none"
              stroke="#0F172A"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            {/* Open Cartoon Hands on Laptop Edge */}
            <ellipse
              cx="53"
              cy="56"
              rx="4.2"
              ry="3"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="1.8"
            />
            <ellipse
              cx="87"
              cy="56"
              rx="4.2"
              ry="3"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="1.8"
            />
          </g>

          {/* Sleek Laptop + Animated Code Cursor */}
          <g>
            <rect
              x="95"
              y="32"
              width="42"
              height="27"
              rx="4"
              fill="#0F172A"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <rect x="98.5" y="35.5" width="35" height="20" rx="2" fill="#172554" />
            <line
              x1="103"
              y1="41"
              x2="117"
              y2="41"
              stroke="#60A5FA"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="103"
              y1="46"
              x2="124"
              y2="46"
              stroke="#9DB8FB"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="103"
              y1="51"
              x2="113"
              y2="51"
              stroke="#FDE047"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect
              x="116"
              y="49.5"
              width="3"
              height="3.2"
              rx="0.6"
              fill="#FFFFFF"
              className="l2-cursor-pulse"
            />
            <rect
              x="90"
              y="58"
              width="52"
              height="3.5"
              rx="1.7"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="1.5"
            />
          </g>

          {/* Star-Yellow Coffee Mug + Looping Steam Wisps */}
          <g>
            <path
              d="M161 36 C159 32, 163 29, 161 25"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="l2-steam-1"
            />
            <path
              d="M167 36 C165 32, 169 29, 167 25"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="l2-steam-2"
            />
            <path
              d="M172 47 C177 47, 177 56, 172 56"
              fill="none"
              stroke="#0F172A"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect
              x="156"
              y="44"
              width="16"
              height="16.5"
              rx="3"
              fill="#F2C616"
              stroke="#0F172A"
              strokeWidth="2"
            />
          </g>
        </svg>
      </div>
      <div className="mt-1 flex items-center justify-between border-t border-white/35 pt-1 font-mono text-[9.5px] font-bold text-[#0F172A]/80">
        <span>SHIPPING WEB &amp; MOBILE</span>
        <span className="text-white drop-shadow-[0_1px_1px_rgba(15,23,42,0.25)]">YK · ID</span>
      </div>
    </div>
  );
}

export function Layer2Dashboard() {
  const { returnToLayer1 } = usePortfolioLayer();
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [stackFilter, setStackFilter] = useState<StackFilter>("all");
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("all");
  const [projectPage, setProjectPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<ModalTab>("overview");
  const [modalScreenMode, setModalScreenMode] = useState<"dual" | 0 | 1>("dual");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [wibTime, setWibTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setWibTime(formatted);
      } catch {
        setWibTime("UTC+7");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    return STEVBEQ_PROJECTS.filter((p) => {
      const matchesCategory =
        projectFilter === "all" ||
        (projectFilter === "mobile" && p.previewType === "mobile") ||
        (projectFilter === "tooling" && p.category.toLowerCase().includes("tooling")) ||
        (projectFilter === "web" &&
          p.previewType === "web" &&
          !p.category.toLowerCase().includes("tooling"));

      const matchesQuery =
        !normalizedQuery ||
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.subtitle.toLowerCase().includes(normalizedQuery) ||
        p.overview.toLowerCase().includes(normalizedQuery) ||
        p.stack.some((s) => s.toLowerCase().includes(normalizedQuery));

      return matchesCategory && matchesQuery;
    });
  }, [projectFilter, normalizedQuery]);

  const totalProjectPages = Math.max(1, Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE));
  const safeProjectPage = Math.min(projectPage, totalProjectPages - 1);
  const paginatedProjects = useMemo(() => {
    const start = safeProjectPage * PROJECTS_PER_PAGE;
    return filteredProjects.slice(start, start + PROJECTS_PER_PAGE);
  }, [filteredProjects, safeProjectPage]);

  const filteredStack = useMemo(() => {
    return RICH_TECH_STACK.filter((item) => {
      const matchesGroup = stackFilter === "all" || item.group === stackFilter;
      const matchesQuery =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.role.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery);
      return matchesGroup && matchesQuery;
    });
  }, [stackFilter, normalizedQuery]);

  const frontendStack = useMemo(
    () => RICH_TECH_STACK.filter((s) => s.group === "frontend-mobile"),
    []
  );
  const backendStack = useMemo(
    () => RICH_TECH_STACK.filter((s) => s.group === "backend-db"),
    []
  );
  const cloudStack = useMemo(
    () => RICH_TECH_STACK.filter((s) => s.group === "cloud-tools"),
    []
  );

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setModalTab("overview");
    setModalScreenMode("dual");
  };

  const stepSelectedProject = (delta: number) => {
    if (!selectedProject) return;
    const idx = STEVBEQ_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + STEVBEQ_PROJECTS.length) % STEVBEQ_PROJECTS.length;
    openProjectModal(STEVBEQ_PROJECTS[nextIdx]);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STEVBEQ_PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1600);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const showUnifiedBentoStack = stackFilter === "all" && !normalizedQuery;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#0F6BFF] via-[#0A5CEB] to-[#084AC4] p-2 text-[#12151B] sm:p-2.5 lg:h-screen lg:overflow-hidden lg:p-3">
      {/* Strictly 1-Viewport Locked App Shell on Desktop */}
      <div className="mx-auto flex min-h-[calc(100vh-1rem)] w-full max-w-[1480px] flex-col overflow-hidden rounded-[22px] bg-[#F2F4F8] shadow-[0_24px_75px_rgba(6,28,86,0.45)] lg:h-full lg:min-h-0 lg:flex-row">
        {/* ================= ZONE A: 3-SEGMENT LEFT RAIL (4 UNIFIED BLUE TABS / ONLY CONTACT WHITE STRIP / GOLD LAYER 1) ================= */}
        <aside className="relative z-40 flex shrink-0 flex-row items-center justify-between bg-[#1673F5] text-white lg:w-[86px] lg:flex-col lg:items-stretch">
          <div className="flex flex-row items-center gap-1.5 px-3 py-2 lg:flex-1 lg:flex-col lg:gap-0 lg:px-0 lg:py-3.5">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-sm transition-transform duration-150 hover:scale-105 active:scale-95 lg:mb-3 lg:h-10 lg:w-10"
              title="StevBeq Overview"
            >
              <img
                src="/assets/logo/LogoLight.webp"
                alt="StevBeq SB Monogram"
                width={40}
                height={40}
                decoding="async"
                className="h-full w-full object-contain"
              />
            </button>

            <nav className="flex flex-row items-center gap-1 lg:w-full lg:flex-col lg:gap-0">
              {[
                { id: "overview" as const, label: "Overview", icon: Home },
                { id: "projects" as const, label: "Projects", icon: FolderGit2 },
                { id: "experience" as const, label: "History", icon: Briefcase },
                { id: "stack" as const, label: "Stack", icon: Code2 },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`group flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-[10px] font-semibold transition-all duration-150 active:scale-95 lg:w-full lg:rounded-none lg:border-b lg:border-white/10 lg:px-1.5 lg:py-2.5 ${
                      isActive
                        ? "bg-white/15 text-white lg:bg-white/12"
                        : "text-blue-100/85 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-150 ${
                        isActive
                          ? "border-white bg-white text-[#1673F5] shadow-sm"
                          : "border-white/45 text-white group-hover:border-white"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Single Canonical Direct Contact Strip (Email / WhatsApp / GitHub) */}
          <div className="hidden flex-col items-center justify-center gap-2.5 bg-white py-3 text-[#1673F5] lg:flex">
            <a
              href={`mailto:${STEVBEQ_PROFILE.contact.email}`}
              className="group relative flex h-8 w-8 items-center justify-center rounded-full border border-[#1673F5]/35 bg-white text-[#1673F5] transition-all duration-150 hover:border-[#1673F5] hover:bg-[#1673F5] hover:text-white active:scale-90"
              aria-label="Send Email to Steven Arnaldo"
            >
              <Mail className="h-3.5 w-3.5" />
              <span className="pointer-events-none absolute left-11 z-50 flex items-center gap-1.5 rounded-full bg-[#0F172A] px-3 py-1.5 font-mono text-[10px] font-bold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-150 group-hover:translate-x-1 group-hover:opacity-100">
                Email · {STEVBEQ_PROFILE.contact.email}
              </span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="group relative flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/40 bg-white text-emerald-600 transition-all duration-150 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white active:scale-90"
              aria-label="Chat via WhatsApp"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="pointer-events-none absolute left-11 z-50 flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1.5 font-mono text-[10px] font-bold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-150 group-hover:translate-x-1 group-hover:opacity-100">
                WhatsApp · {STEVBEQ_PROFILE.contact.phone}
              </span>
            </a>

            <a
              href={STEVBEQ_PROFILE.contact.github}
              target="_blank"
              rel="noreferrer"
              className="group relative flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 transition-all duration-150 hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white active:scale-90"
              aria-label="Open GitHub Profile"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span className="pointer-events-none absolute left-11 z-50 flex items-center gap-1.5 rounded-full bg-[#0F172A] px-3 py-1.5 font-mono text-[10px] font-bold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-150 group-hover:translate-x-1 group-hover:opacity-100">
                GitHub · @{STEVBEQ_PROFILE.handle}
              </span>
            </a>
          </div>

          {/* Bottom Gold Layer 1 Return Block */}
          <button
            type="button"
            onClick={() => returnToLayer1(false)}
            className="flex shrink-0 cursor-pointer items-center justify-center gap-1.5 bg-[#F2C616] px-3 py-2 text-[10px] font-black tracking-wide text-white uppercase transition-all duration-150 hover:bg-[#E0B50E] active:scale-95 lg:flex-col lg:gap-1 lg:px-1.5 lg:py-2.5"
            title="Return to Layer 1 Scroll Showcase"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#E0B50E] shadow-xs lg:h-7 lg:w-7">
              <ArrowLeft className="h-3.5 w-3.5 stroke-[2.6]" />
            </span>
            <span className="leading-tight text-[#12151B] lg:text-white lg:drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">
              LAYER 1
            </span>
          </button>
        </aside>

        {/* ================= MAIN WORKSPACE ================= */}
        <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
          {/* REDESIGNED VIVID BLUE HEADER BANNER (Current Status Only + Live Clock + Architectural Polish) */}
          <div className="relative flex h-[138px] w-full shrink-0 flex-col justify-between overflow-hidden bg-gradient-to-r from-[#1668EB] via-[#1772F5] to-[#2B9BF7] px-4 py-3 text-white lg:h-[144px] lg:px-6 xl:h-[156px]">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 left-1/3 h-56 w-56 rounded-full bg-[#60A5FA]/30 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-12 right-12 h-44 w-44 rounded-full bg-[#FDE047]/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.14]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.6) 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Subtle Architectural Arc Accent on Far Right */}
            <svg
              viewBox="0 0 220 140"
              aria-hidden
              className="pointer-events-none absolute -right-4 -bottom-2 hidden h-36 w-56 opacity-20 md:block"
              fill="none"
            >
              <circle cx="170" cy="110" r="88" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="5 6" />
              <circle cx="170" cy="110" r="56" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx="170" cy="110" r="24" stroke="#FDE047" strokeWidth="1.4" />
            </svg>

            {/* Top Header Row: Dynamic Workspace Breadcrumb + Search | Live Clock + Status */}
            <div className="relative z-20 flex items-center justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <div className="hidden items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider uppercase backdrop-blur-md sm:inline-flex">
                  <span className="text-blue-100">StevBeq</span>
                  <span className="text-white/45">·</span>
                  <span className="text-white">{TAB_TITLES[activeTab]}</span>
                </div>

                <div className="flex w-full max-w-[240px] items-center justify-between rounded-full border border-white/30 bg-white/20 py-0.5 pr-0.5 pl-3.5 backdrop-blur-md transition-colors duration-150 focus-within:bg-white/30 sm:max-w-[270px]">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setProjectPage(0);
                    }}
                    placeholder="Search projects, stack..."
                    className="w-full bg-transparent text-xs font-medium text-white placeholder:text-white/80 focus:outline-none"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setProjectPage(0);
                      }}
                      className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#1673F5] shadow-sm active:scale-90"
                      aria-label="Clear search"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  ) : (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#1673F5] shadow-sm">
                      <Search className="h-3 w-3" />
                    </span>
                  )}
                </div>
              </div>

              <div className="hidden items-center gap-2 sm:flex">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 font-mono text-[10.5px] font-semibold text-white backdrop-blur-md">
                  <Clock className="h-3 w-3 text-blue-100" />
                  <span>{wibTime ? `Yogyakarta · ${wibTime} WIB` : "Yogyakarta · UTC+7"}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[10.5px] font-bold text-white backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)]" />
                  Open to Opportunities
                </span>
              </div>
            </div>

            {/* Bottom Current-Status Strip (Current Track ONLY, ZERO Duplicate Socials!) */}
            <div className="relative z-20 hidden items-center justify-between gap-4 lg:flex lg:pl-[34.5%] xl:pl-[26%]">
              <div className="flex flex-wrap items-center gap-5 text-[11px] xl:gap-7 xl:text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 bg-white/12 xl:h-8 xl:w-8">
                    <GraduationCap className="h-3.5 w-3.5" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-bold text-white">UKDW Yogyakarta</p>
                    <p className="text-[10px] text-blue-100">
                      S1 Information Systems · Semester 5
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 bg-white/12 xl:h-8 xl:w-8">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-bold text-white">{STEVBEQ_PROFILE.location.city}</p>
                    <p className="text-[10px] text-blue-100">Indonesia · UTC+7</p>
                  </div>
                </div>

                <div className="hidden items-center gap-2.5 xl:flex">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/12">
                    <Code2 className="h-3.5 w-3.5" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-bold text-white">Fullstack Web &amp; Mobile</p>
                    <p className="text-[10px] text-blue-100">Next.js · Laravel · Flutter</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= LOCKED BODY SPLIT ================= */}
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 px-4 pb-3.5 lg:grid-cols-12 lg:px-6 lg:pb-4">
            {/* ZONE B: CONSISTENT PROFILE PILLAR + LOOPING 2D COMPANION (ZERO Duplicate Contact Buttons!) */}
            <div className="relative z-30 -mt-10 flex min-h-0 flex-col lg:col-span-4 lg:-mt-[50px] lg:h-[calc(100%+50px)] xl:col-span-3 xl:-mt-[56px] xl:h-[calc(100%+56px)]">
              <div className="flex h-full min-h-0 flex-col rounded-[20px] bg-white shadow-[0_16px_40px_rgba(15,35,85,0.14)]">
                {/* Crisp Upper Profile Header */}
                <div className="flex shrink-0 flex-col items-center px-4 pt-0 pb-3.5 text-center">
                  <div className="relative -mt-9 xl:-mt-10">
                    <div className="h-[70px] w-[70px] overflow-hidden rounded-full border-[3.5px] border-white bg-gradient-to-b from-blue-100 to-slate-100 shadow-md xl:h-[78px] xl:w-[78px]">
                      <img
                        src="/assets/me/Foto-Semi-Formal.webp"
                        alt={STEVBEQ_PROFILE.fullName}
                        width={78}
                        height={78}
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <span
                      className="absolute right-0.5 bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500"
                      title="Available for Opportunities"
                    />
                  </div>

                  <h1 className="mt-1.5 text-[17px] font-black tracking-tight text-[#2B3340] xl:text-[18px]">
                    Steven Arnaldo
                  </h1>
                  <p className="text-[11px] font-medium leading-tight text-slate-500">
                    {STEVBEQ_PROFILE.role}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] font-bold text-[#1673F5]">
                    @{STEVBEQ_PROFILE.handle}
                  </p>

                  {/* 2-Column Blue Stats */}
                  <div className="mt-2.5 grid w-full grid-cols-2 divide-x divide-slate-200 border-t border-slate-100 pt-2">
                    <div>
                      <p className="text-base font-black leading-none text-[#1673F5] xl:text-lg">
                        {STEVBEQ_PROJECTS.length}
                      </p>
                      <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                        Featured Builds
                      </p>
                    </div>
                    <div>
                      <p className="text-base font-black leading-none text-[#1673F5] xl:text-lg">
                        {RICH_TECH_STACK.length}
                      </p>
                      <p className="mt-0.5 text-[10px] font-medium text-slate-400">Core Stack</p>
                    </div>
                  </div>
                </div>

                {/* Consistent Lower Sky-Blue Track + Looping 2D Coder Companion */}
                <div className="flex min-h-0 flex-1 flex-col justify-between overflow-hidden rounded-b-[20px] bg-gradient-to-b from-[#A3C7F8] via-[#89B7F5] to-[#659FF0]">
                  <div className="flex min-h-0 flex-1 flex-col gap-2.5 p-3">
                    <div>
                      <p className="mb-1.5 text-center text-[10px] font-extrabold tracking-wide text-white uppercase drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]">
                        Quick Highlights
                      </p>

                      <div className="space-y-1.5">
                        {QUICK_HIGHLIGHTS.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveTab("experience")}
                            className="flex w-full cursor-pointer items-center justify-between gap-2 overflow-hidden rounded-xl bg-white px-2.5 py-2 text-left shadow-xs transition-all duration-150 hover:-translate-y-[1px] hover:shadow-sm active:scale-[0.98]"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[9.5px] font-black text-white ${item.badgeClass}`}
                              >
                                {item.badge}
                              </span>
                              <div className="min-w-0 leading-tight">
                                <p className="truncate text-[11px] font-bold text-[#1E293B]">
                                  {item.title}
                                </p>
                                <p className="truncate text-[9.5px] text-slate-500">
                                  {item.subtitle}
                                </p>
                              </div>
                            </div>

                            {item.isCurrent && (
                              <span className="shrink-0 rounded-full bg-blue-50 px-1.5 py-0.5 font-mono text-[8.5px] font-extrabold text-[#1673F5] uppercase">
                                Active
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Looping 2D Animated Coder Mascot Filling Lower Track Harmoniously */}
                    <LoopingCoderCompanion />
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("experience")}
                    className="w-full shrink-0 cursor-pointer bg-gradient-to-r from-[#1E88B8] to-[#1D7F9C] py-2 text-center text-[11px] font-bold text-white transition-all duration-150 hover:brightness-110 active:brightness-95"
                  >
                    View Full History →
                  </button>
                </div>
              </div>
            </div>

            {/* ================= ZONE C: ZERO-SCROLL RIGHT WORKSPACE ================= */}
            <div className="flex min-h-0 min-w-0 flex-col pt-3 lg:col-span-8 xl:col-span-9">
              {/* TAB 1: OVERVIEW */}
              {activeTab === "overview" && (
                <div
                  key="tab-overview"
                  className="l2-tab-enter flex min-h-0 flex-1 flex-col gap-3.5"
                >
                  <div className="grid min-h-0 flex-1 grid-cols-1 gap-3.5 xl:grid-cols-12">
                    {/* Signature Gold About Me Card */}
                    <div className="relative flex flex-col justify-between overflow-hidden rounded-[18px] bg-gradient-to-br from-[#EDD01E] via-[#E7C616] to-[#DFB90E] p-4 text-[#222014] shadow-sm xl:col-span-5 xl:p-5">
                      <svg
                        viewBox="0 0 180 180"
                        fill="none"
                        aria-hidden
                        className="pointer-events-none absolute -right-5 -bottom-5 h-36 w-36 opacity-[0.11]"
                      >
                        <rect
                          x="22"
                          y="72"
                          width="58"
                          height="18"
                          rx="9"
                          transform="rotate(-34 22 72)"
                          fill="#0B0D12"
                        />
                        <rect
                          x="22"
                          y="112"
                          width="58"
                          height="18"
                          rx="9"
                          transform="rotate(-34 22 112)"
                          fill="#0B0D12"
                        />
                        <path
                          d="M90 42H124C138.36 42 150 53.64 150 68C150 76.2 146.2 83.5 140.27 88.27C146.2 93.04 150 100.35 150 108.55C150 122.9 138.36 134.55 124 134.55H90"
                          stroke="#0B0D12"
                          strokeWidth="18"
                          strokeLinecap="round"
                        />
                        <circle cx="96" cy="88" r="14" fill="#0B0D12" />
                      </svg>

                      <div className="relative z-10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1673F5] text-white shadow-xs">
                              <User className="h-3.5 w-3.5" />
                            </span>
                            <h2 className="text-sm font-extrabold text-[#1E222B]">About Me</h2>
                          </div>
                          <span className="rounded-full bg-[#1E222B]/10 px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-[#1E222B]">
                            YOGYAKARTA · ID
                          </span>
                        </div>

                        <p className="mt-3 text-[12.5px] font-medium leading-relaxed text-[#242113] xl:text-[13px]">
                          I&apos;m <strong>Steven Arnaldo Setiawan</strong>, an{" "}
                          <strong>Information Systems (Sem 5) student at UKDW</strong> and{" "}
                          <strong>Fullstack Web &amp; Mobile Developer</strong> crafting reliable
                          products from database schema to fluid UI.
                        </p>

                        <p className="mt-2 text-[12px] leading-relaxed text-[#2D2A19]/90">
                          Experienced as a Fullstack Programmer at{" "}
                          <strong>PT. Indo Techno Medic</strong>, shipping builds with{" "}
                          <strong>Next.js, React, Laravel, Flutter</strong> &amp;{" "}
                          <strong>PostgreSQL</strong>.
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {["Fullstack Web", "Flutter Mobile", "SQL & REST APIs"].map((chip) => (
                            <span
                              key={chip}
                              className="rounded-md bg-[#1E222B]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#1E222B]"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="relative z-10 mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1E222B] px-3 py-1.5 font-mono text-[10px] font-bold text-[#F4D03F] transition-all duration-150 hover:bg-[#1673F5] hover:text-white active:scale-95"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3 w-3" />
                              Email Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              {STEVBEQ_PROFILE.contact.email}
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Clean Featured Projects 2x2 Grid */}
                    <div className="flex min-h-0 flex-col rounded-[18px] border border-slate-200/80 bg-white p-4 shadow-xs xl:col-span-7 xl:p-5">
                      <div className="mb-3 flex shrink-0 items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1673F5] text-white shadow-xs">
                            <FolderGit2 className="h-3.5 w-3.5" />
                          </span>
                          <h2 className="text-sm font-extrabold text-[#1E293B]">
                            Featured Projects
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveTab("projects")}
                          className="cursor-pointer font-mono text-[10.5px] font-bold text-[#1673F5] transition hover:underline active:scale-95"
                        >
                          View All ({STEVBEQ_PROJECTS.length}) →
                        </button>
                      </div>

                      {filteredProjects.length === 0 ? (
                        <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-200 text-xs text-slate-400">
                          No matching projects for &ldquo;{searchQuery}&rdquo;
                        </div>
                      ) : (
                        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 sm:grid-rows-2">
                          {filteredProjects.slice(0, 4).map((project) => {
                            const mono = getProjectMonogram(project);
                            return (
                              <button
                                key={project.id}
                                type="button"
                                onClick={() => openProjectModal(project)}
                                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3 text-left transition-all duration-150 hover:-translate-y-[1px] hover:border-[#1673F5]/60 hover:bg-blue-50/40 active:scale-[0.985]"
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center justify-between gap-2">
                                    <span
                                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] font-black shadow-xs transition-transform duration-150 group-hover:scale-105 ${mono.bg}`}
                                    >
                                      {mono.code}
                                    </span>
                                    <span className="shrink-0 rounded-md bg-white px-2 py-0.5 font-mono text-[9px] font-bold text-[#1673F5] ring-1 ring-slate-200/80">
                                      {getProjectCategoryBadge(project)} · {project.year}
                                    </span>
                                  </div>

                                  <p className="mt-2 truncate text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#1673F5]">
                                    {project.title}
                                  </p>
                                  <p className="truncate text-[10.5px] font-medium text-slate-500">
                                    {project.subtitle}
                                  </p>
                                </div>

                                <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-2">
                                  <div className="flex min-w-0 items-center gap-1 overflow-hidden">
                                    {project.stack.slice(0, 2).map((tech) => (
                                      <span
                                        key={tech}
                                        className="shrink-0 rounded bg-white px-1.5 py-0.5 font-mono text-[9px] font-semibold text-slate-600 ring-1 ring-slate-200/70"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                  <span className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[9.5px] font-bold text-[#1673F5]">
                                    Inspect <ArrowRight className="h-3 w-3" />
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom Full-Width Core Capabilities Strip (All 4 Pillars in One Clean Row) */}
                  <div className="shrink-0 rounded-[18px] border border-slate-200/80 bg-white px-4 py-3 shadow-xs xl:px-5 xl:py-3.5">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1673F5] text-white shadow-xs xl:h-6 xl:w-6">
                          <Sparkles className="h-3 w-3 xl:h-3.5 xl:w-3.5" />
                        </span>
                        <h2 className="text-xs font-extrabold text-[#1E293B] xl:text-sm">
                          Core Capabilities
                        </h2>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setStackFilter("all");
                          setActiveTab("stack");
                        }}
                        className="cursor-pointer font-mono text-[10.5px] font-bold text-[#1673F5] transition hover:underline"
                      >
                        Explore Tech Stack →
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
                      {CORE_CAPABILITIES.map((cap) => (
                        <button
                          key={cap.title}
                          type="button"
                          onClick={() => {
                            setStackFilter(cap.filter);
                            setActiveTab("stack");
                          }}
                          className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-100 bg-[#F8FAFC] px-3 py-2 text-left transition-all duration-150 hover:border-blue-200/90 hover:bg-blue-50/40 active:scale-[0.98]"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-xs ring-1 ring-slate-200/70 xl:h-8 xl:w-8">
                            <TechStackLogo id={cap.logoId} className="h-full w-full" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[11.5px] font-extrabold text-[#1E293B]">
                              {cap.title}
                            </p>
                            <p className="truncate font-mono text-[9.5px] text-slate-500">
                              {cap.detail}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: SCALABLE PROJECTS GRID + CATEGORY FILTERS + PAGINATION */}
              {activeTab === "projects" && (
                <div
                  key="tab-projects"
                  className="l2-tab-enter flex min-h-0 flex-1 flex-col gap-3"
                >
                  {/* Toolbar: Category Filter + Clean Pagination Ready for >8 Projects */}
                  <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-[16px] border border-slate-200/90 bg-white px-4 py-2.5 shadow-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
                        { id: "all" as const, label: "All Builds" },
                        { id: "web" as const, label: "Web Apps" },
                        { id: "mobile" as const, label: "Mobile Apps" },
                        { id: "tooling" as const, label: "Tooling & Lab" },
                      ].map((tab) => {
                        const active = projectFilter === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                              setProjectFilter(tab.id);
                              setProjectPage(0);
                            }}
                            className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[10px] font-bold transition-all duration-150 active:scale-95 ${
                              active
                                ? "bg-[#1673F5] text-white shadow-xs"
                                : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-[#1673F5]"
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                      <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-500">
                        {filteredProjects.length}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="mr-1 font-mono text-[10px] font-semibold text-slate-500">
                        Page {safeProjectPage + 1} / {totalProjectPages}
                      </span>
                      <button
                        type="button"
                        disabled={safeProjectPage === 0}
                        onClick={() => setProjectPage((p) => Math.max(0, p - 1))}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-[#1673F5] hover:text-[#1673F5] disabled:cursor-not-allowed disabled:opacity-35"
                        aria-label="Previous projects page"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={safeProjectPage >= totalProjectPages - 1}
                        onClick={() =>
                          setProjectPage((p) => Math.min(totalProjectPages - 1, p + 1))
                        }
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-[#1673F5] hover:text-[#1673F5] disabled:cursor-not-allowed disabled:opacity-35"
                        aria-label="Next projects page"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Fixed 2x2 Slot Grid (Cards maintain clean proportions even when fewer than 4 match!) */}
                  {paginatedProjects.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center rounded-[18px] border border-dashed border-slate-300 bg-white text-xs text-slate-400">
                      No projects match the current filter.
                    </div>
                  ) : (
                    <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-2 md:grid-rows-2">
                      {paginatedProjects.map((proj) => (
                        <article
                          key={proj.id}
                          onClick={() => openProjectModal(proj)}
                          className="group flex min-h-0 cursor-pointer flex-col overflow-hidden rounded-[18px] border border-slate-200/90 bg-white shadow-xs transition-all duration-150 hover:-translate-y-[2px] hover:border-[#1673F5]/60 hover:shadow-md active:scale-[0.985]"
                        >
                          <div
                            className={`relative flex h-[40%] max-h-[104px] min-h-[70px] w-full shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br px-4 py-2 ${proj.stageGradient}`}
                          >
                            {proj.previewType === "mobile" ? (
                              <div className="flex h-full items-center justify-center gap-2.5">
                                <img
                                  src={proj.previewImages[0]}
                                  alt={`${proj.title} screen 1`}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full rounded-lg border border-white/20 object-contain shadow-md"
                                />
                                {proj.previewImages[1] && (
                                  <img
                                    src={proj.previewImages[1]}
                                    alt={`${proj.title} screen 2`}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full rounded-lg border border-white/20 object-contain shadow-md"
                                  />
                                )}
                              </div>
                            ) : (
                              <img
                                src={proj.previewImages[0]}
                                alt={proj.title}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-auto max-w-full rounded-lg border border-white/15 object-cover object-top shadow-md transition-transform duration-200 group-hover:scale-[1.03]"
                              />
                            )}
                          </div>

                          <div className="flex min-h-0 flex-1 flex-col justify-between overflow-hidden px-3.5 py-2.5 xl:px-4">
                            <div className="min-h-0 overflow-hidden">
                              <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
                                <span className="shrink-0 rounded bg-blue-50 px-2 py-0.5 font-bold text-[#1673F5]">
                                  {getProjectCategoryBadge(proj)}
                                </span>
                                <span className="font-semibold text-slate-400">
                                  {proj.year}
                                </span>
                              </div>
                              <h3 className="mt-1 truncate text-[13.5px] font-extrabold leading-tight text-[#1E293B] xl:text-[15px]">
                                {proj.title}
                              </h3>
                              <p className="truncate text-[10.5px] font-semibold leading-tight text-[#1673F5]">
                                {proj.subtitle}
                              </p>
                              <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-500">
                                {proj.overview}
                              </p>
                            </div>

                            <div className="mt-1.5 flex shrink-0 items-center justify-between gap-2 border-t border-slate-100 pt-1.5">
                              <div className="flex min-w-0 flex-nowrap items-center gap-1 overflow-hidden">
                                {proj.stack.slice(0, 3).map((s) => (
                                  <span
                                    key={s}
                                    className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-slate-700"
                                  >
                                    {s}
                                  </span>
                                ))}
                                {proj.stack.length > 3 && (
                                  <span className="shrink-0 font-mono text-[9px] font-bold text-slate-400">
                                    +{proj.stack.length - 3}
                                  </span>
                                )}
                              </div>
                              <span className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[10px] font-bold text-[#1673F5]">
                                Inspect <ArrowRight className="h-3 w-3" />
                              </span>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: HISTORY — CLEAN BLUE-THREAD VERTICAL TIMELINE */}
              {activeTab === "experience" && (
                <div
                  key="tab-experience"
                  className="l2-tab-enter grid min-h-0 flex-1 grid-cols-1 gap-3.5 xl:grid-cols-12"
                >
                  {/* Work & Organizational Leadership Timeline */}
                  <div className="flex min-h-0 flex-col rounded-[18px] border border-slate-200/90 bg-white p-4 shadow-xs xl:col-span-7">
                    <h3 className="flex shrink-0 items-center gap-2 text-sm font-extrabold text-[#1E293B]">
                      <Briefcase className="h-4 w-4 text-[#1673F5]" />
                      Experience &amp; Leadership
                    </h3>

                    <div className="mt-3 ml-2 flex min-h-0 flex-1 flex-col justify-between border-l-2 border-[#1673F5]/20 pl-4">
                      {STEVBEQ_EXPERIENCE.map((exp) => (
                        <div key={exp.id} className="relative">
                          <span
                            className={`absolute top-3 -left-[22px] h-2.5 w-2.5 rounded-full border-2 border-white shadow-xs ${
                              exp.type === "work" ? "bg-[#1673F5]" : "bg-emerald-500"
                            }`}
                          />
                          <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] px-3.5 py-2.5 transition-colors duration-150 hover:border-blue-200/80">
                            <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[9.5px] font-bold">
                              <span
                                className={
                                  exp.type === "work" ? "text-[#1673F5]" : "text-emerald-700"
                                }
                              >
                                {exp.type === "work" ? "INDUSTRY ROLE" : "ORGANIZATIONAL LEADERSHIP"}
                              </span>
                              <span className="rounded bg-white px-2 py-0.5 text-slate-500 ring-1 ring-slate-200/70">
                                {exp.period}
                              </span>
                            </div>
                            <h4 className="mt-1 truncate text-[13px] font-extrabold text-[#1E293B]">
                              {exp.company}
                            </h4>
                            <p className="truncate text-[11px] font-semibold text-slate-700">
                              {exp.role}
                            </p>
                            <p className="mt-1 line-clamp-2 text-[10.5px] leading-snug text-slate-500">
                              {exp.summary}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Academic Journey Timeline */}
                  <div className="flex min-h-0 flex-col rounded-[18px] border border-slate-200/90 bg-white p-4 shadow-xs xl:col-span-5">
                    <h3 className="flex shrink-0 items-center gap-2 text-sm font-extrabold text-[#1E293B]">
                      <GraduationCap className="h-4 w-4 text-[#1673F5]" />
                      Academic Journey
                    </h3>

                    <div className="mt-3 ml-2 flex min-h-0 flex-1 flex-col justify-between border-l-2 border-[#1673F5]/20 pl-4">
                      {STEVBEQ_EDUCATION.map((edu) => {
                        const isCurrent = edu.id === "ukdw-s1";
                        return (
                          <div key={edu.id} className="relative">
                            <span
                              className={`absolute top-3 -left-[22px] h-2.5 w-2.5 rounded-full border-2 border-white shadow-xs ${
                                isCurrent ? "bg-[#1673F5] ring-2 ring-blue-200" : "bg-slate-400"
                              }`}
                            />
                            <div
                              className={`rounded-xl border px-3.5 py-2.5 transition-colors duration-150 ${
                                isCurrent
                                  ? "border-[#1673F5]/35 bg-blue-50/55"
                                  : "border-slate-100 bg-[#F8FAFC] hover:border-blue-200/70"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] font-bold">
                                <span
                                  className={
                                    isCurrent
                                      ? "rounded bg-[#1673F5] px-2 py-0.5 text-white"
                                      : "text-slate-500"
                                  }
                                >
                                  {isCurrent ? "CURRENT · SEMESTER 5" : edu.status.toUpperCase()}
                                </span>
                                <span className="text-slate-400">{edu.period}</span>
                              </div>
                              <h4 className="mt-1 text-[13px] font-extrabold leading-snug text-[#1E293B]">
                                {edu.institution}
                              </h4>
                              <p className="mt-0.5 truncate text-[11px] font-medium text-slate-600">
                                {edu.degree}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: 3-DOMAIN TECH STACK BENTO (ZERO AWKWARD STRETCH & ZERO POPUPS!) */}
              {activeTab === "stack" && (
                <div
                  key="tab-stack"
                  className="l2-tab-enter flex min-h-0 flex-1 flex-col gap-3"
                >
                  <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-[16px] border border-slate-200/90 bg-white px-4 py-2.5 shadow-xs">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1673F5] text-white">
                        <Layers className="h-3.5 w-3.5" />
                      </span>
                      <h2 className="text-xs font-extrabold text-[#1E293B] sm:text-sm">
                        Tech Stack &amp; Architecture
                      </h2>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-500">
                        {filteredStack.length} Tools
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1">
                      {[
                        { id: "all" as const, label: `All Domains (${RICH_TECH_STACK.length})` },
                        { id: "frontend-mobile" as const, label: "Web & Mobile" },
                        { id: "backend-db" as const, label: "Backend & SQL" },
                        { id: "cloud-tools" as const, label: "Cloud & Tooling" },
                      ].map((tab) => {
                        const active = stackFilter === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setStackFilter(tab.id)}
                            className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition-all duration-150 active:scale-95 ${
                              active
                                ? "bg-[#1673F5] text-white shadow-xs"
                                : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-[#1673F5]"
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {showUnifiedBentoStack ? (
                    <div className="grid min-h-0 flex-1 grid-cols-1 content-start gap-3 overflow-y-auto">
                      {/* Frontend & Mobile */}
                      <section className="rounded-[18px] border border-slate-200/90 bg-white p-3.5 shadow-xs">
                        <div className="mb-2.5 flex items-center justify-between">
                          <h3 className="font-mono text-[10.5px] font-bold tracking-wider text-[#1673F5] uppercase">
                            Frontend &amp; Mobile
                          </h3>
                          <span className="font-mono text-[10px] text-slate-400">
                            {frontendStack.length} Tools
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {frontendStack.map((tech) => (
                            <div
                              key={tech.id}
                              className="relative flex items-center gap-2.5 overflow-hidden rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5 transition-colors duration-150 hover:border-[#1673F5]/45"
                            >
                              <span
                                className="absolute inset-y-0 left-0 w-[3px]"
                                style={{ backgroundColor: tech.accentHex }}
                              />
                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg p-1.5 ${tech.tintBg}`}
                              >
                                <TechStackLogo id={tech.id} className="h-full w-full" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-xs font-extrabold text-[#1E293B]">
                                  {tech.name}
                                </p>
                                <p className="truncate text-[10px] text-slate-500">{tech.role}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>

                      {/* Backend & Databases */}
                      <section className="rounded-[18px] border border-slate-200/90 bg-white p-3.5 shadow-xs">
                        <div className="mb-2.5 flex items-center justify-between">
                          <h3 className="font-mono text-[10.5px] font-bold tracking-wider text-[#1673F5] uppercase">
                            Backend &amp; Databases
                          </h3>
                          <span className="font-mono text-[10px] text-slate-400">
                            {backendStack.length} Tools
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {backendStack.map((tech) => (
                            <div
                              key={tech.id}
                              className="relative flex items-center gap-2.5 overflow-hidden rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5 transition-colors duration-150 hover:border-[#1673F5]/45"
                            >
                              <span
                                className="absolute inset-y-0 left-0 w-[3px]"
                                style={{ backgroundColor: tech.accentHex }}
                              />
                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg p-1.5 ${tech.tintBg}`}
                              >
                                <TechStackLogo id={tech.id} className="h-full w-full" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-xs font-extrabold text-[#1E293B]">
                                  {tech.name}
                                </p>
                                <p className="truncate text-[10px] text-slate-500">{tech.role}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>

                      {/* Cloud & Tools */}
                      <section className="rounded-[18px] border border-slate-200/90 bg-white p-3.5 shadow-xs">
                        <div className="mb-2.5 flex items-center justify-between">
                          <h3 className="font-mono text-[10.5px] font-bold tracking-wider text-[#1673F5] uppercase">
                            Cloud &amp; Tools
                          </h3>
                          <span className="font-mono text-[10px] text-slate-400">
                            {cloudStack.length} Tools
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                          {cloudStack.map((tech) => (
                            <div
                              key={tech.id}
                              className="relative flex items-center gap-2.5 overflow-hidden rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5 transition-colors duration-150 hover:border-[#1673F5]/45"
                            >
                              <span
                                className="absolute inset-y-0 left-0 w-[3px]"
                                style={{ backgroundColor: tech.accentHex }}
                              />
                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg p-1.5 ${tech.tintBg}`}
                              >
                                <TechStackLogo id={tech.id} className="h-full w-full" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-xs font-extrabold text-[#1E293B]">
                                  {tech.name}
                                </p>
                                <p className="truncate text-[10px] text-slate-500">{tech.role}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  ) : filteredStack.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center rounded-[18px] border border-dashed border-slate-300 bg-white text-xs text-slate-400">
                      No technologies match &ldquo;{searchQuery}&rdquo;
                    </div>
                  ) : (
                    /* Filtered / Searched Natural-Height Cards (Clean Icon + Name + Role + 1-line Note) */
                    <div className="min-h-0 flex-1 overflow-y-auto rounded-[18px] border border-slate-200/90 bg-white p-4 shadow-xs">
                      <div className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredStack.map((tech) => (
                          <div
                            key={tech.id}
                            className="relative flex h-auto flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/85 bg-[#F8FAFC] p-3.5 transition-colors duration-150 hover:border-[#1673F5]/45"
                          >
                            <span
                              className="absolute inset-x-0 top-0 h-[3px]"
                              style={{ backgroundColor: tech.accentHex }}
                            />
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl p-1.5 ${tech.tintBg}`}
                              >
                                <TechStackLogo id={tech.id} className="h-full w-full" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[13px] font-extrabold text-[#1E293B]">
                                  {tech.name}
                                </p>
                                <p className="truncate text-[10.5px] font-medium text-[#1673F5]">
                                  {tech.role}
                                </p>
                              </div>
                            </div>

                            <p className="mt-2.5 line-clamp-2 text-[11px] leading-relaxed text-slate-600">
                              {tech.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ================= RICH INTERACTIVE PROJECT CASE-STUDY MODAL ================= */}
      {selectedProject && (
        <div
          className="l2-backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="l2-modal-pop flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[24px] bg-white text-[#1E293B] shadow-[0_32px_90px_rgba(4,16,45,0.5)] md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* LEFT VISUAL STAGE + LIVE ACTIONS */}
            <div
              className={`relative flex flex-col justify-between bg-gradient-to-br p-5 text-white md:w-[48%] ${selectedProject.stageGradient}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-bold tracking-wider uppercase backdrop-blur-md">
                  {selectedProject.previewType === "mobile" ? (
                    <Smartphone className="h-3 w-3" />
                  ) : (
                    <Monitor className="h-3 w-3" />
                  )}
                  {selectedProject.previewType === "mobile"
                    ? "Mobile Application"
                    : "Web Application"}
                </span>

                <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-white/85">
                  {selectedProject.role} · {selectedProject.year}
                </span>
              </div>

              {/* Preview Artwork (+ Screen Toggle for Multi-Screen Mobile Previews) */}
              <div className="my-4 flex flex-col items-center justify-center">
                {selectedProject.previewType === "mobile" ? (
                  <>
                    <div className="flex h-56 items-center justify-center gap-4">
                      {(modalScreenMode === "dual" || modalScreenMode === 0) && (
                        <img
                          src={selectedProject.previewImages[0]}
                          alt={`${selectedProject.title} screen 1`}
                          loading="lazy"
                          decoding="async"
                          className="h-full rounded-2xl border-[3px] border-white/20 object-contain shadow-2xl"
                        />
                      )}
                      {selectedProject.previewImages[1] &&
                        (modalScreenMode === "dual" || modalScreenMode === 1) && (
                          <img
                            src={selectedProject.previewImages[1]}
                            alt={`${selectedProject.title} screen 2`}
                            loading="lazy"
                            decoding="async"
                            className="h-full rounded-2xl border-[3px] border-white/20 object-contain shadow-2xl"
                          />
                        )}
                    </div>

                    {selectedProject.previewImages.length > 1 && (
                      <div className="mt-3 flex items-center gap-1.5 rounded-full bg-black/25 p-1 backdrop-blur-md">
                        {[
                          { id: "dual" as const, label: "All Views" },
                          { id: 0 as const, label: "Screen 1" },
                          { id: 1 as const, label: "Screen 2" },
                        ].map((opt) => (
                          <button
                            key={String(opt.id)}
                            type="button"
                            onClick={() => setModalScreenMode(opt.id)}
                            className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[9.5px] font-bold transition ${
                              modalScreenMode === opt.id
                                ? "bg-white text-[#0F172A]"
                                : "text-white/75 hover:text-white"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="w-full overflow-hidden rounded-xl border border-white/15 bg-[#090B10] shadow-2xl">
                    <div className="flex h-7 items-center justify-between border-b border-white/10 bg-[#121622] px-3">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
                        <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
                        <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
                      </div>
                      <span className="font-mono text-[9.5px] text-white/45">
                        stevbeq.dev/builds/{selectedProject.id}
                      </span>
                      <span className="font-mono text-[9.5px] text-white/35">
                        {selectedProject.year}
                      </span>
                    </div>
                    <img
                      src={selectedProject.previewImages[0]}
                      alt={selectedProject.title}
                      loading="lazy"
                      decoding="async"
                      className="aspect-video w-full object-cover object-top"
                    />
                  </div>
                )}
              </div>

              {/* Action Strip: Live Demo / GitHub / Dedicated Full Case Study */}
              <div className="flex flex-wrap items-center gap-2">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C616] px-3.5 py-2 text-[11px] font-black text-[#0F172A] shadow-sm transition hover:bg-white active:scale-95"
                  >
                    Live Demo <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-2 text-[11px] font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-[#0F172A] active:scale-95"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    GitHub Repo
                  </a>
                )}
                <Link
                  href={`/projects/${selectedProject.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[11px] font-bold text-[#1673F5] shadow-sm transition hover:bg-blue-50 active:scale-95"
                >
                  Full Case Study <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* RIGHT INTERACTIVE TABBED BREAKDOWN */}
            <div className="flex flex-1 flex-col justify-between overflow-y-auto bg-white p-5 sm:p-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-black tracking-tight text-[#0F172A]">
                      {selectedProject.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-bold text-[#1673F5]">
                      {selectedProject.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => stepSelectedProject(-1)}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-[#1673F5] hover:text-[#1673F5]"
                      aria-label="Previous project"
                      title="Previous project"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSelectedProject(1)}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-[#1673F5] hover:text-[#1673F5]"
                      aria-label="Next project"
                      title="Next project"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="ml-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-[#0F172A] hover:text-white active:scale-90"
                      aria-label="Close detail modal"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* 3 Interactive Modal Tabs */}
                <div className="mt-4 flex flex-wrap gap-1.5 border-b border-slate-100 pb-3">
                  {[
                    { id: "overview" as const, label: "Overview" },
                    { id: "challenge" as const, label: "Challenge & Impact" },
                    { id: "architecture" as const, label: "Architecture" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setModalTab(t.id)}
                      className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[10.5px] font-bold transition ${
                        modalTab === t.id
                          ? "bg-[#1673F5] text-white shadow-xs"
                          : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-[#1673F5]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Tab 1: Overview */}
                {modalTab === "overview" && (
                  <div className="mt-4 space-y-4">
                    <p className="text-[13px] leading-relaxed text-slate-600">
                      {selectedProject.overview}
                    </p>

                    <div className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3">
                      <div>
                        <p className="font-mono text-[9px] font-bold text-slate-400 uppercase">
                          Role
                        </p>
                        <p className="mt-0.5 text-[11px] font-bold text-[#1E293B]">
                          {selectedProject.role}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[9px] font-bold text-slate-400 uppercase">
                          Timeline
                        </p>
                        <p className="mt-0.5 text-[11px] font-bold text-[#1E293B]">
                          {selectedProject.year}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[9px] font-bold text-slate-400 uppercase">
                          Type
                        </p>
                        <p className="mt-0.5 text-[11px] font-bold text-[#1E293B]">
                          {getProjectCategoryBadge(selectedProject)}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3.5">
                      <p className="mb-2 font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                        Key Highlights
                      </p>
                      <ul className="space-y-1.5 text-xs font-medium text-slate-700">
                        {selectedProject.highlights.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1673F5]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Tab 2: Challenge & Impact */}
                {modalTab === "challenge" && (
                  <div className="mt-4 space-y-3">
                    <div className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4">
                      <p className="font-mono text-[10px] font-bold tracking-wider text-[#1673F5] uppercase">
                        The Challenge
                      </p>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-slate-700">
                        {selectedProject.challenge}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-blue-100 bg-blue-50/45 p-4">
                      <p className="font-mono text-[10px] font-bold tracking-wider text-[#1673F5] uppercase">
                        Outcome &amp; Impact
                      </p>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-slate-700">
                        {selectedProject.outcome}
                      </p>
                    </div>
                  </div>
                )}

                {/* Tab 3: Architecture & Complete Stack */}
                {modalTab === "architecture" && (
                  <div className="mt-4 space-y-4">
                    <div className="space-y-2.5">
                      {selectedProject.architecture.map((step, i) => (
                        <div
                          key={step}
                          className="flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1673F5] font-mono text-[10px] font-bold text-white">
                            0{i + 1}
                          </span>
                          <p className="text-xs leading-relaxed text-slate-700">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3.5">
                <p className="mb-2 font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200/80 bg-[#F8FAFC] px-2.5 py-1 font-mono text-[10px] font-bold text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
