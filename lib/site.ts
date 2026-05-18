export const metrics = [
  {
    label: "Focus",
    value: "SaaS + Systems",
    detail: "Scalable application architecture and product delivery for revenue-backed use cases."
  },
  {
    label: "Approach",
    value: "Practical",
    detail: "Decisions grounded in user value, operational simplicity, and shipping velocity."
  },
  {
    label: "Strength",
    value: "Backend Depth",
    detail: "Distributed thinking, clean service boundaries, observability, and performance discipline."
  },
  {
    label: "Style",
    value: "Low Noise",
    detail: "Minimal interfaces, strong defaults, and systems that stay understandable as they grow."
  }
] as const;

export const aboutPoints = [
  {
    kicker: "Architecture",
    title: "Scalable by design",
    description:
      "I build systems that are easy to evolve: clear boundaries, sensible abstractions, and infrastructure choices that support growth rather than slow it down."
  },
  {
    kicker: "Execution",
    title: "Fast without fragility",
    description:
      "Shipping quickly matters, but not at the cost of long-term drag. I optimize for momentum while keeping the codebase operationally sane."
  },
  {
    kicker: "Product",
    title: "Business-aware engineering",
    description:
      "Good software solves a business problem first. I care about workflows, margins, support burden, and what users actually need to succeed."
  },
  {
    kicker: "Quality",
    title: "Calm systems, clear interfaces",
    description:
      "From APIs to dashboards, I prefer clarity over cleverness. The result is software teams can maintain confidently and customers can trust."
  }
] as const;

export const projects = [
  {
    category: "B2B SaaS",
    name: "OpsPilot",
    year: "2026",
    description:
      "A workflow orchestration platform for service teams to automate repetitive back-office processes, approvals, and operational reporting.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    impact: "Reduced manual turnaround time across key ops flows by pairing clear automation with strong auditability."
  },
  {
    category: "Platform",
    name: "SignalStack",
    year: "2025",
    description:
      "An internal platform layer for service health, deployment visibility, and developer observability across multiple environments.",
    stack: ["Go", "OpenTelemetry", "Docker", "Grafana"],
    impact: "Gave teams faster root-cause visibility and a cleaner path to operating distributed services with confidence."
  },
  {
    category: "Vertical Tooling",
    name: "LedgerFlow",
    year: "2024",
    description:
      "A finance-facing SaaS product that simplified exception handling, reconciliation workflows, and status visibility for non-technical operators.",
    stack: ["React", "Python", "FastAPI", "Redis"],
    impact: "Turned error-prone operational work into a guided workflow with better throughput and fewer support escalations."
  }
] as const;

export const writings = [
  {
    category: "Systems",
    title: "Designing software that stays simple under growth",
    summary:
      "A practical framework for avoiding accidental complexity while scaling architecture, teams, and product expectations.",
    meta: "8 min read"
  },
  {
    category: "SaaS",
    title: "Shipping internal tools that people actually use",
    summary:
      "Why operational software succeeds when it reduces friction, respects context, and makes the next action obvious.",
    meta: "6 min read"
  },
  {
    category: "Engineering",
    title: "Technical choices with business consequences",
    summary:
      "Notes on picking tradeoffs that support revenue, delivery speed, and maintainability instead of chasing unnecessary complexity.",
    meta: "7 min read"
  }
] as const;

export const contactLinks = [
  {
    label: "Email",
    value: "hello@nitheeshgovind.dev",
    href: "mailto:hello@nitheeshgovind.dev",
    description: "For product work, consulting, and technical collaboration."
  },
  {
    label: "GitHub",
    value: "github.com/nitheeshgovind",
    href: "https://github.com/nitheeshgovind",
    description: "Selected code, experiments, and practical engineering work."
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nitheeshgovind",
    href: "https://www.linkedin.com/in/nitheeshgovind",
    description: "Professional background, experience, and network."
  },
  {
    label: "Writing",
    value: "Essays and technical notes",
    href: "#writing",
    description: "Short-form thinking on systems, products, and shipping."
  }
] as const;
