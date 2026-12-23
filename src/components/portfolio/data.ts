import type { TimelineItem } from "@/components/ui/timeline";

export const profile = {
  name: "Muhamad Rizal Fahlepi",
  short: "Rizal",
  headline: "IT Infrastructure & Operations | System Reliability | Network & Endpoint Management",
  email: "Rizalmfahlepi@gmail.com",
  location: "Surabaya, Indonesia",
  cv: "/Muhamad-Rizal-Fahlepi-CV.pdf",
  availability: "Open to collaborate on my projects",
  summary:
    "I keep bank IT running — ATMs, laptops and networks — and build AI-powered apps on the side.",
};

export const stats = [
  { to: 5, suffix: "+", label: "years in IT" },
  { to: 200, suffix: "+", label: "ATMs managed" },
  { to: 98, suffix: "%", label: "uptime" },
  { to: 30, suffix: "%", label: "less downtime" },
  { to: 72.4, decimals: 1, suffix: "%", label: "ML win rate" },
  { to: 7, label: "certificates" },
];

export const marqueeSkills = [
  "Network Administration", "Active Directory", "Domain Configuration", "ITIL", "Incident Management", "Change Management",
  "IT Governance", "SLA Management", "AWS EC2", "Google Cloud Run", "Docker", "CI/CD", "Python", "XGBoost", "scikit-learn",
  "FastAPI", "RAG Pipelines", "Next.js", "TypeScript", "PostgreSQL", "Prompt Engineering", "Backup & Recovery",
];

export const skillGroups: { id: string; label: string; items: string[] }[] = [
  {
    id: "infra",
    label: "IT Infrastructure",
    items: ["Network Administration", "Server Management", "Domain Configuration", "Active Directory", "IT Infrastructure Management", "AWS EC2", "GCP Virtual Machine"],
  },
  {
    id: "itsm",
    label: "IT Service Mgmt",
    items: ["ITIL Framework", "Incident Management", "Change Management", "IT Governance", "SLA Management", "SOP Development"],
  },
  { id: "security", label: "Data Security", items: ["Backup & Recovery", "Information Security", "Network Security", "Access Control"] },
  {
    id: "ml",
    label: "ML & AI",
    items: ["Python", "XGBoost", "scikit-learn", "ML Pipeline", "FastAPI", "RAG Pipelines", "LLM APIs (Claude, Gemini, ChatGPT)"],
  },
  {
    id: "ai-dev",
    label: "AI-Assisted Dev",
    items: ["Advanced Prompt Engineering", "Rapid Prototyping", "Logic Formulation", "System Architecture", "Cursor", "Antigravity 2.0", "GitHub Copilot"],
  },
  {
    id: "stack",
    label: "Tech Stack",
    items: ["TypeScript", "Next.js", "PHP", "SQL", "PostgreSQL", "Google Cloud Run", "Docker", "CI/CD", "Git", "REST APIs"],
  },
];

export const experience: TimelineItem[] = [
  {
    role: "IT Deployment Specialist – Endpoint & Network",
    company: "PT. Intikom Berlian Mustika (Bank Danamon project)",
    place: "Surabaya, Gresik, Sidoarjo",
    period: "Jan 2026 – Present",
    current: true,
    points: [
      "Set up laptops & PCs for every Danamon employee in 3 cities",
      "Join devices to the bank network, securely",
      "Plan my own rollout schedule and track inventory",
    ],
  },
  {
    role: "AI-Assisted Machine Learning & Software Engineer",
    company: "Freelance",
    place: "Remote",
    period: "2024 – Present",
    current: true,
    points: [
      "Build ML models that filter trades (51% → 72% win rate)",
      "Build real-time AI agents and business web apps",
      "Deploy and run them 24/7 on AWS & Google Cloud",
    ],
  },
  {
    role: "ATM Support Specialist (BCA Outsourcing)",
    company: "PT. EXA Mitra Solusi & PT. KPSG",
    place: "Surabaya & Regional",
    period: "Jan 2021 – Dec 2025",
    points: [
      "Kept 200+ BCA ATMs running at 98% uptime",
      "Fixed hardware, software & network faults on-site (−30% downtime)",
      "Secure cash refills, maintenance, LAN, UPS & CCTV",
    ],
  },
  {
    role: "Electric Engineering Technician",
    company: "PT. Indoprima Gemilang Engineering",
    place: "Surabaya",
    period: "Oct 2019 – May 2020",
    points: [
      "Maintained factory machines, motors & control systems",
      "Repaired hydraulics, welding & CNC machines",
    ],
  },
  {
    role: "Maintenance Technician",
    company: "PT. SSC Works",
    place: "Samarinda & Surabaya",
    period: "Sep 2016 – Sep 2019",
    points: [
      "Serviced cranes, CNC & welding equipment",
      "Looked after office network, CCTV & IT assets",
    ],
  },
];

export const projects = [
  {
    name: "Dhelpi POS",
    kind: "Web app",
    blurb: "Cashier app for shops with many branches.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    href: "https://www.dhelpi.my.id",
    cta: "Visit site",
    metric: null as string | null,
  },
  {
    name: "fieldguide-agent",
    kind: "AI agent",
    blurb: "AI assistant that guides field technicians live.",
    tags: ["FastAPI", "WebSocket", "RAG"],
    href: "https://github.com/Mrizalfahlepi/fieldguide-agent",
    cta: "View on GitHub",
    metric: null,
  },
  {
    name: "SR_Mapping_NN-XGBoost",
    kind: "ML pipeline",
    blurb: "ML model that skips bad trades.",
    tags: ["Python", "XGBoost", "Neural Networks"],
    href: "https://github.com/Mrizalfahlepi/SR_Mapping_NN",
    cta: "View on GitHub",
    metric: "Win rate 51.3% → 72.4%",
  },
];

export const certifications = [
  { name: "Google IT Support Professional Certificate", issuer: "Google / Coursera", year: "2026", href: "https://coursera.org/verify/professional-cert/Q788W6MTV133" },
  { name: "Data Scientist Supervisor", issuer: "Digital Talent Academy, Komdigi", year: "2026", href: "https://digitalent.kominfo.go.id/cek-sertifikat" },
  { name: "Associate Data Scientist + Python", issuer: "Digital Talent Academy, Komdigi", year: "2026", href: "https://digitalent.kominfo.go.id/cek-sertifikat" },
  { name: "Claude with Amazon Bedrock", issuer: "Anthropic", year: "", href: "https://verify.skilljar.com/c/9ow9y3dig8qj" },
  { name: "Introduction to Model Context Protocol", issuer: "Anthropic", year: "", href: "https://verify.skilljar.com/c/wfw63ccn6umf" },
  { name: "Building with the Claude API", issuer: "Anthropic", year: "", href: "https://verify.skilljar.com/c/etunyiujjqi2" },
  { name: "EF SET English Certificate (C1 Advanced, 63/100)", issuer: "EF SET", year: "", href: "https://cert.efset.org/4PiUyV" },
];

export const education = [
  { name: "Bachelor of Management (active)", school: "Universitas Terbuka · Surabaya", period: "2022 – Present" },
  { name: "Vocational High School", school: "SMK Negeri 2 Jember", period: "2012 – 2015" },
];

export const languages = ["Indonesian (native)", "English (C1 Advanced)", "Javanese / Madurese / Sundanese (active)"];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
