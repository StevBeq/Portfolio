export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  description: string;
  overview: string;
  challenge: string;
  architecture: string[];
  outcome: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  accentColor: string;
  /** "web" renders a 16:9 landscape screenshot frame; "mobile" renders dual side-by-side phone mockups */
  previewType: "web" | "mobile";
  /** Paths under /public/assets/projects/ — swap with your real screenshots anytime */
  previewImages: string[];
  stageGradient: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  type: "work" | "organization";
  summary: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  status: string;
}

export const STEVBEQ_PROFILE = {
  handle: "StevBeq",
  handleSplit: ["STEV", "BEQ"] as const,
  fullName: "Steven Arnaldo Setiawan",
  role: "Fullstack Web & Mobile Developer",
  tagline:
    "Fullstack web & mobile developer. One person, both platforms — from the database schema to the last frame of motion.",
  bioScrubText:
    "Steven Arnaldo Setiawan — a fullstack developer in Yogyakarta who treats every product as one continuous system. React, Next.js, and Laravel for the web. Flutter and Dart for mobile. PostgreSQL and Supabase underneath.",
  location: {
    city: "Sleman, Yogyakarta",
    country: "Indonesia",
    timezone: "UTC+7 (WIB)",
  },
  contact: {
    email: "stevenarnald@gmail.com",
    phone: "+62 877-3928-0104",
    github: "https://github.com/StevBeq",
    githubUsername: "StevBeq",
  },
} as const;

export const STEVBEQ_PROJECTS: ProjectItem[] = [
  {
    id: "proof-of-grudge",
    index: "01",
    title: "Proof-Of-Grudge",
    subtitle: "Adversarial MPC Dead-Man's Switch",
    category: "Web App · Next.js · NEAR MPC",
    year: "2026",
    role: "Fullstack & Protocol Engineer",
    description:
      "Oracle-free adversarial dead-man's switch on NEAR Testnet with keyless deployment (keys: []) and deterministic Sepolia ETH releases via NEAR Chain Signatures (MPC), replacing trusted guardians with symmetrical grief-resistant bonds.",
    overview:
      "Proof-Of-Grudge is an oracle-free dead-man's switch deployed on NEAR Testnet using keyless accounts and NEAR Chain Signatures (MPC) to authorize deterministic Sepolia ETH releases once countdown liveness expires.",
    challenge:
      "Conventional on-chain dead-man's switches rely on trusted third-party guardians or centralized cron relayers, reintroducing custody bottlenecks, collusion risk, and ambiguous dispute resolution.",
    architecture: [
      "Deployed smart contract logic under keyless configuration (keys: []) so administrative override keys cannot alter countdown or payout rules after initialization.",
      "Integrated NEAR Chain Signatures (MPC) to construct and sign deterministic Ethereum Sepolia settlement payloads directly from verified contract state transitions.",
      "Engineered symmetrical grief-resistant bond mechanics and live challenge-window telemetry inside a Next.js App Router and TypeScript operator interface.",
    ],
    outcome:
      "Demonstrated end-to-end trustless dead-man's switch settlement across NEAR Testnet and Sepolia ETH with zero off-chain guardian dependencies.",
    highlights: [
      "Keyless contract deployment (keys: []) for trustless execution",
      "Cross-chain deterministic Sepolia ETH release via NEAR MPC Chain Signatures",
      "Symmetrical grief-resistant bond mechanics replacing third-party guardians",
    ],
    stack: ["TypeScript", "Next.js", "NEAR Protocol", "MPC Signatures", "Sepolia ETH", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/StevBeq/Proof-Of-Grudge",
    liveUrl: "https://proof-of-grudge.vercel.app",
    accentColor: "#FF4D00",
    previewType: "web",
    previewImages: ["/assets/projects/proof-of-grudge.svg"],
    stageGradient: "from-[#2D1810] via-[#1B1215] to-[#0D0E14]",
  },
  {
    id: "kwaktodo",
    index: "02",
    title: "KwakTodo",
    subtitle: "Cross-Platform Mobile Task Engine",
    category: "Mobile App · Flutter · Dart",
    year: "2025",
    role: "Mobile Developer",
    description:
      "Native-feel cross-platform mobile task and workflow manager engineered with Flutter and Dart, focused on clean state management, fast tactile interactions, and distraction-free daily planning.",
    overview:
      "KwakTodo is a cross-platform Flutter application designed around immediate gesture responsiveness, structured daily priorities, and resilient local-to-cloud task persistence.",
    challenge:
      "Mobile task apps often suffer from sluggish list rebuilds, bloated navigation trees, and jarring transitions that break momentum during quick daily capture.",
    architecture: [
      "Structured modular Flutter widget trees with localized state updates to preserve 60fps scrolling and list transitions across Android and iOS targets.",
      "Wired Firebase services and REST API synchronization paths for reliable persistence across active user sessions.",
      "Refined one-handed task prioritization, completion feedback, and clean typographic spacing for low-friction daily check-ins.",
    ],
    outcome:
      "Delivered a cohesive cross-platform mobile task manager with fluid native-feel gestures and clean cloud-ready architecture.",
    highlights: [
      "60fps cross-platform rendering with custom Flutter widget architecture",
      "Clean local & cloud-ready reactive state flow",
      "Streamlined task prioritization and daily habit tracking",
    ],
    stack: ["Flutter", "Dart", "Firebase", "REST API"],
    githubUrl: "https://github.com/StevBeq/KwakTodo",
    accentColor: "#10B981",
    previewType: "mobile",
    previewImages: ["/assets/projects/kwaktodo-1.svg", "/assets/projects/kwaktodo-2.svg"],
    stageGradient: "from-[#064E3B] via-[#0A2E2A] to-[#081519]",
  },
  {
    id: "indo-techno-medic",
    index: "03",
    title: "Enterprise Case Study",
    subtitle: "PT. Indo Techno Medic Fullstack System",
    category: "Enterprise Web · Laravel · SQL",
    year: "2025",
    role: "Fullstack Programmer",
    description:
      "End-to-end fullstack web application developed during a 4-month programmer tenure at PT. Indo Techno Medic, delivering structured database architecture, RESTful service layers, and responsive operational dashboards.",
    overview:
      "Developed production fullstack modules during a 4-month programmer tenure at PT. Indo Techno Medic, connecting relational medical/enterprise schemas to clean role-based web workflows.",
    challenge:
      "Clinical and operational staff needed strict permission boundaries, consistent auditability across records, and fast querying without multi-step manual bottlenecks.",
    architecture: [
      "Engineered structured MVC service boundaries and RESTful endpoints in PHP and Laravel with validated request contracts.",
      "Modeled normalized MySQL and PostgreSQL tables with indexed query paths to keep operational reporting and lookups responsive.",
      "Built responsive Tailwind CSS operational views tailored to distinct staff permissions and clinical workflows.",
    ],
    outcome:
      "Delivered dependable fullstack internal web modules uniting schema integrity, role-based access control, and day-to-day operational speed.",
    highlights: [
      "Engineered complete backend & frontend modules as Fullstack Programmer",
      "Relational database modeling and query optimization (MySQL / PostgreSQL)",
      "Role-based workflows tailored for medical/enterprise operations",
    ],
    stack: ["PHP", "Laravel", "JavaScript", "MySQL", "PostgreSQL", "Tailwind CSS", "Git"],
    accentColor: "#3B82F6",
    previewType: "web",
    previewImages: ["/assets/projects/indo-techno-medic.svg"],
    stageGradient: "from-[#172554] via-[#101C3B] to-[#0B1020]",
  },
  {
    id: "near-polygraph-krs",
    index: "04",
    title: "StevBeq Lab & Tooling",
    subtitle: "Schedule Flow KRS & near-polygraph",
    category: "Web Tooling · Vue · TypeScript",
    year: "2025–2026",
    role: "Creator & Fullstack Engineer",
    description:
      "Collection of open-source repositories including university course scheduling automation (Schedule Flow KRS) and experimental TypeScript developer tooling (near-polygraph).",
    overview:
      "An active engineering sandbox uniting academic workflow automation (Schedule Flow KRS) with experimental TypeScript and web tooling prototypes (near-polygraph).",
    challenge:
      "Manual course enrollment planning and rapid protocol prototyping suffer from hard-to-spot schedule collisions and slow feedback loops across terminal and UI tools.",
    architecture: [
      "Built interactive KRS academic timetable composition and schedule conflict detection interfaces using Vue, React, and Vite.",
      "Combined strict TypeScript frontend modules with Python automation scripts and Supabase storage for rapid fullstack iteration.",
      "Maintained clean open-source repository structures geared toward fast visual debugging and reusable component patterns.",
    ],
    outcome:
      "Published modular open-source utilities and scheduling tools actively refined under the @StevBeq GitHub workspace.",
    highlights: [
      "Interactive KRS academic schedule planner and conflict visualizer",
      "Experimental TypeScript tooling and web interface prototypes",
    ],
    stack: ["TypeScript", "React", "Vue", "Vite", "Python", "Supabase"],
    githubUrl: "https://github.com/StevBeq",
    accentColor: "#A855F7",
    previewType: "web",
    previewImages: ["/assets/projects/stevbeq-lab.svg"],
    stageGradient: "from-[#2E1065] via-[#1B1035] to-[#0D0A1A]",
  },
];

export const STEVBEQ_TECH_STACK = {
  frontendAndMobile: [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Vue + Vite",
    "Flutter (Dart)",
    "Tailwind CSS",
    "GSAP (60fps Motion)",
  ],
  backendAndData: [
    "PHP",
    "Laravel",
    "Python",
    "Rust",
    "REST APIs",
    "PostgreSQL",
    "MySQL",
    "Supabase",
    "Firebase",
  ],
  infraAndWeb3: [
    "Docker",
    "Git & GitHub",
    "Vercel",
    "NEAR Testnet / MPC",
  ],
} as const;

export const STEVBEQ_EXPERIENCE: ExperienceItem[] = [
  {
    id: "itm-programmer",
    role: "Fullstack Developer (Programmer)",
    company: "PT. Indo Techno Medic",
    period: "Tenure: 4 Months",
    duration: "4 Months",
    type: "work",
    summary:
      "Completed an end-to-end enterprise case study project as a Fullstack Developer, handling database schema design, backend API engineering, and frontend interface implementation.",
  },
  {
    id: "ukm-olahraga-uty",
    role: "Head of Human Resources (Ketua Divisi SDM)",
    company: "Unit Kegiatan Mahasiswa (UKM) Olahraga — UTY",
    period: "2024 – 2025",
    duration: "1 Year",
    type: "organization",
    summary:
      "Led member recruitment, talent development, and organizational coordination across university sports divisions.",
  },
  {
    id: "hmsi-uty",
    role: "Member of Economic Resource Division (Divisi Sumber Daya Ekonomi)",
    company: "Himpunan Mahasiswa Sistem Informasi (HMSI) — UTY",
    period: "2024 – 2025",
    duration: "1 Year",
    type: "organization",
    summary:
      "Managed organizational funding initiatives, creative sponsorship programs, and student entrepreneurship activities.",
  },
];

export const STEVBEQ_EDUCATION: EducationItem[] = [
  {
    id: "ukdw-s1",
    institution: "Universitas Kristen Duta Wacana (UKDW)",
    degree: "S1 — Information Systems (Sistem Informasi)",
    period: "Semester 5 · Active",
    status: "Current Track",
  },
  {
    id: "uty-d3",
    institution: "Universitas Teknologi Yogyakarta (UTY)",
    degree: "D3 — Information Systems (Sistem Informasi)",
    period: "Graduating Aug 2026",
    status: "Associate Degree",
  },
  {
    id: "sman-11",
    institution: "SMA Negeri 11 Yogyakarta",
    degree: "Natural Sciences (IPA)",
    period: "Graduated 2023",
    status: "High School Diploma",
  },
];
