// All copy + structured data for the Mizan investor site lives here,
// so the founder can edit messaging in one place.

export const NAV = [
  { id: "vision", label: "Vision" },
  { id: "problem", label: "Problem" },
  { id: "products", label: "Products" },
  { id: "why-now", label: "Why now" },
  { id: "market", label: "Market" },
  { id: "model", label: "Model" },
  { id: "roadmap", label: "Roadmap" },
  { id: "founder", label: "Founder" },
];

export const PRODUCTS = [
  {
    key: "grc",
    name: "GRC Expert",
    tagline: "An AI compliance team that never sleeps",
    status: "Live prototype",
    statusTone: "live",
    summary:
      "Connects to your stack, learns your regulatory obligations, and does the work — then hands you evidence an auditor will accept.",
    points: [
      ["Generate", "Policies, risk registers, and control narratives, drafted to your frameworks."],
      ["Assess", "Gap and risk assessments, framework mapping, third-party risk scoring."],
      ["Prove", "Evidence collection, audit assistance, and regulator-ready reporting."],
      ["Decide", "Executive dashboards, AI recommendations, and live compliance posture."],
    ],
    chips: ["SAMA CSF", "NCA ECC / ECC-2", "PDPL", "SDAIA", "ISO 27001", "NIST CSF", "+12 more"],
    mock: "grc",
  },
  {
    key: "soc",
    name: "SOC AI",
    tagline: "An AI analyst layer over the tools you already run",
    status: "2027",
    statusTone: "next",
    summary:
      "Instead of replacing your SIEM, Mizan sits on top of it — turning raw alerts into explained, prioritized, decision-ready incidents.",
    points: [
      ["Explain", "Plain-language incident summaries for analysts and executives."],
      ["Prioritize", "Threat triage that surfaces what actually matters first."],
      ["Investigate", "Root-cause analysis, attack-path mapping, MITRE ATT&CK tagging."],
      ["Respond", "Playbook generation and guided investigation assistance."],
    ],
    chips: ["SIEM-agnostic", "MITRE ATT&CK", "Root-cause", "Playbooks", "Exec summaries"],
    mock: "soc",
  },
  {
    key: "marketing",
    name: "Marketing Intelligence",
    tagline: "A senior marketing strategist, available 24/7",
    status: "In development",
    statusTone: "dev",
    summary:
      "Connect your ad accounts and let Mizan read the spend the way a seasoned strategist would — finding waste, predicting performance, and reallocating budget.",
    points: [
      ["Analyze", "Unified read across Google, Meta, LinkedIn, TikTok, and Snapchat."],
      ["Find waste", "Pinpoints under-performing spend before the quarter ends."],
      ["Predict", "Forecasts performance and models budget scenarios."],
      ["Recommend", "Executive reports with clear, AI-generated next moves."],
    ],
    chips: ["Google Ads", "Meta", "LinkedIn", "TikTok", "Snapchat"],
    mock: "marketing",
  },
  {
    key: "hajj",
    name: "Hajj & Umrah AI",
    tagline: "A communication layer for the world's largest gathering",
    status: "Flagship · long horizon",
    statusTone: "flagship",
    summary:
      "Real-time, two-way AI interpretation for public safety. An officer speaks Arabic, a pilgrim speaks any language — both understood instantly.",
    points: [
      ["Translate", "Two-way live voice translation with automatic language detection."],
      ["Respond", "Emergency and medical mode, with an offline fallback."],
      ["Locate", "Lost-person assistance and wayfinding at crowd scale."],
      ["Coordinate", "Crowd management and field operations for security forces."],
    ],
    chips: ["Software-first", "Offline mode", "Voice-to-voice", "Vision 2030 flagship"],
    mock: "hajj",
  },
];

export const WHY_NOW = [
  {
    icon: "FileCheck",
    title: "Regulation became mandatory and time-boxed",
    body: "ECC-2-2024 now compels every entity touching national infrastructure to comply on fixed deadlines. SAMA CSF and PDPL turn compliance into a recurring, board-funded obligation — not a one-off project.",
  },
  {
    icon: "BrainCircuit",
    title: "AI crossed the reliability threshold",
    body: "Models can now reason over controls, draft policy, and assemble evidence at expert level — and Arabic-first models make native regulatory work possible for the first time.",
  },
  {
    icon: "ServerCog",
    title: "Sovereign AI rails now exist in-Kingdom",
    body: "HUMAIN Core, the AWS Riyadh region, and Bedrock mean a Saudi startup can deploy compliant, in-Kingdom AI today — without building the infrastructure.",
  },
];

export const MARKET = [
  { value: 5.0, prefix: "$", suffix: "B", label: "Saudi cybersecurity spend in 2026", sub: "Growing double-digit through 2031" },
  { value: 1.2, prefix: "~$", suffix: "B", label: "Serviceable market", sub: "GRC, security ops & compliance" },
  { value: 85, prefix: "$", suffix: "M", label: "Targeted ARR by 2030", sub: "Across KSA, then the GCC" },
  { value: 130, prefix: "$", suffix: "B", label: "AI's contribution to Saudi GDP by 2030", sub: "Over 40% of the entire Middle East — PwC" },
];

export const TIERS = [
  {
    name: "Growth",
    audience: "Mid-market & fintech",
    price: "SAR 80–150K",
    unit: "/ year",
    features: ["Core GRC modules", "1–2 frameworks", "Self-serve onboarding", "Email support"],
    featured: false,
  },
  {
    name: "Enterprise",
    audience: "Banks, insurers, large enterprises",
    price: "SAR 250–600K",
    unit: "/ year",
    features: ["Full platform", "Unlimited frameworks", "Integrations & SSO", "Priority support"],
    featured: true,
  },
  {
    name: "Government",
    audience: "Ministries & public bodies",
    price: "SAR 1–3M+",
    unit: "/ project",
    features: ["Sovereign deployment", "Custom frameworks", "Professional services", "Dedicated team"],
    featured: false,
  },
];

export const ECONOMICS = [
  { stat: "80%+", label: "target gross margin (SaaS)" },
  { stat: "120%+", label: "net revenue retention" },
  { stat: "3", label: "revenue lines: SaaS · license · services" },
];

export const ROADMAP = [
  {
    period: "Now — 2026",
    title: "GRC Expert",
    tone: "emerald",
    body: "Win regulated enterprises — banks, fintech, insurance. Prove hours saved and audits passed with 3–5 design partners.",
    milestones: ["3–5 paying logos", "Production platform on sovereign cloud", "Security certifications"],
  },
  {
    period: "2027",
    title: "SOC AI",
    tone: "emerald",
    body: "The natural upsell to the same CISO. An AI layer over existing SIEM: incident explanation, triage, MITRE mapping, playbooks.",
    milestones: ["SOC AI early access", "Channel partnerships live", "Seed round closed"],
  },
  {
    period: "2028",
    title: "Government & Public Safety",
    tone: "gold",
    body: "First government deployments. Launch the Hajj & Umrah communication platform pilot — software-first, validated before any hardware.",
    milestones: ["First government project", "Hajj/Umrah pilot", "Marketing Intelligence GA"],
  },
  {
    period: "2029 — 2030",
    title: "GCC Expansion",
    tone: "emerald",
    body: "Replicate the framework-native model across the UAE, Qatar, Bahrain, Kuwait, and Oman. Become the region's operational AI layer.",
    milestones: ["UAE & Qatar entry", "Series A", "SAR 85M ARR trajectory"],
  },
];

export const PROBLEMS = [
  ["Manual & slow", "A single framework gap assessment or policy refresh takes teams weeks to months of expert effort."],
  ["Expensive by default", "Consultancies bill premium day-rates — and the knowledge leaves when the engagement ends."],
  ["Always behind", "Regulations change faster than teams can re-map controls, re-collect evidence, and re-prove compliance."],
  ["Talent doesn't exist", "Saudi Arabia faces a ~50% hiring gap for senior security and GRC roles — the scarcest, most expensive labor."],
];

export const FOUNDER = {
  name: "Nusaybah AlHarbi",
  role: "Founder & CEO",
  bio: [
    "A cybersecurity GRC specialist who builds and runs compliance programs for SAMA-licensed Saudi institutions — not an outsider guessing at this market.",
    "Deep, current command of SAMA CSF, NCA ECC / ECC-2, PDPL, and SDAIA — the exact frameworks Mizan automates.",
    "Already shipped the GRC Expert prototype and a suite of AI tools. An operator and a builder in one person.",
  ],
  edge: [
    "Lives inside the buyer network — design partners are warm, not cold.",
    "Encodes regulation a horizontal platform never will.",
    "Builds in Arabic and English, natively.",
  ],
};
