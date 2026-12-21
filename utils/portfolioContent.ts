export type FocusKey = "solutions" | "ai" | "systems" | "global";

export type ProjectCategoryFilter =
  | "All"
  | "AI & Agents"
  | "Enterprise & Integrations"
  | "Multi-Tenant SaaS"
  | "Marketplaces";

export const portfolio = {
  person: {
    name: "Abubakar Sohail",
    firstName: "Abubakar",
    initials: "AS",
    role: "Solutions Engineer at Google",
    headlineRole: "Solutions Engineer @ Google · AI & Systems Architecture",
    shortTagline: "Solutions Engineering · Applied AI · Distributed Systems",
    location: "Singapore",
    availability: "Always happy to connect with engineers, founders, and teams.",
    email: "abubakarsohail83@gmail.com",
    resume: "/as.pdf",
    github: "https://github.com/AbubakarSohail83",
    linkedin: "https://www.linkedin.com/in/abubakar-sohail-090b0015a/",
    siteUrl: "https://abubakarsohail.online",
    portrait: "/self.png",
    offDutyPortrait: "/test.jpeg",
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "Sandbox", href: "#sandbox" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#work" },
    { label: "Writing", href: "#writing" },
    { label: "Say Hi", href: "#contact" },
  ],
  heroStats: [
    { label: "Currently", value: "Google · SG", note: "AdMob & Mobile Ads" },
    { label: "Sweet Spot", value: "Code + Clients", note: "Solutions & Applied AI" },
    { label: "Latency Win", value: "~30% faster", note: "SQL & API tuning" },
    { label: "Shipped", value: "20+ products", note: "SaaS, ERP & AI" },
  ],
  builderAttributes: [
    {
      name: "Backend & Distributed Systems",
      level: 95,
      tag: "Python · Node · Rails · Java",
      tone: "emerald" as const,
    },
    {
      name: "Enterprise Integrations",
      level: 94,
      tag: "SAP S/4HANA · OpenAPI · GraphQL",
      tone: "terracotta" as const,
    },
    {
      name: "Applied AI & Agent Workflows",
      level: 90,
      tag: "LLMs · FastAPI · Guardrails",
      tone: "marigold" as const,
    },
    {
      name: "Solutions & Partner Delivery",
      level: 96,
      tag: "Discovery · Prototypes · Scale",
      tone: "cobalt" as const,
    },
  ],
  focusModes: [
    {
      id: "solutions" as FocusKey,
      label: "Solutions",
      badge: "Google · Singapore",
      summary:
        "Pitching and architecting scalable partner solutions and custom AI pipelines—while troubleshooting apps across Java, Android, iOS, and Unity with Core Eng, Product, and Sales.",
      highlights: [
        "Java · Android · iOS · Unity",
        "Custom AI pipelines",
        "Core Eng, Product & Sales",
      ],
    },
    {
      id: "ai" as FocusKey,
      label: "Applied AI",
      badge: "Beyond Demos",
      summary:
        "Shipping LLM and multi-agent pipelines with deterministic checks, clean evaluation loops, and clear fallbacks so they hold up in production.",
      highlights: ["FastAPI + OpenAI/Gemini", "Deterministic guardrails", "Micro1 AI Certified"],
    },
    {
      id: "systems" as FocusKey,
      label: "Systems",
      badge: "Built to Last",
      summary:
        "Connecting modern cloud services with legacy enterprise stacks like SAP S/4HANA, designing multi-tenant SaaS, and keeping queues calm under load.",
      highlights: ["SAP S/4HANA & OpenAPI", "Multi-tenant RBAC", "K8s · ArgoCD · Dynatrace"],
    },
    {
      id: "global" as FocusKey,
      label: "Global",
      badge: "UTC+8 · Cross-Timezone",
      summary:
        "Based in Singapore, with years of hands-on delivery alongside engineering and product teams across Asia-Pacific, the UK, Europe, and the US.",
      highlights: ["Singapore home base", "APAC & UK/Europe overlap", "Distributed team lead"],
    },
  ],
  experience: [
    {
      id: "google",
      sequence: "01",
      status: "Current",
      company: "Google",
      role: "Solutions Engineer",
      period: "Sep 2026 — Present",
      location: "Singapore",
      domain: "AdMob · Custom AI & Scalable Partner Solutions",
      summary:
        "Pitching and architecting scalable solutions and custom AI pipelines for partners, troubleshooting apps across Java, Android, iOS, and Unity, and partnering with Core Eng, Product, and Sales to grow the ads business.",
      challenge:
        "Partners run apps across very different stacks (Java, Android, iOS, Unity) and need fast, reliable fixes alongside scalable technical ideas that drive real ads growth and partner satisfaction.",
      built:
        "Custom AI pipelines and bespoke partner solutions, scalable workflow automations, and hands-on fixes spanning AdMob, Google Mobile Ads SDK, and mediation across Android, iOS, Unity, and Java.",
      result:
        "Boosted ads business impact and partner satisfaction by turning one-off technical blockers into scalable, repeatable solutions.",
      leadership:
        "Pitch new ideas, architect them end-to-end, and work closely with Core Engineering, Product, and Sales stakeholders to land measurable partner outcomes.",
      technologies: [
        "Solutions Architecture",
        "Custom AI Pipelines",
        "Java",
        "Android",
        "iOS",
        "Unity",
        "AdMob & Mobile Ads SDK",
        "Workflow Automation",
      ],
    },
    {
      id: "techprysm",
      sequence: "02",
      status: "Contract",
      company: "Techprysm",
      role: "Software Engineer",
      period: "Jun 2026 — Aug 2026",
      location: "US · Remote",
      domain: "Enterprise Integration · SAP S/4HANA",
      summary:
        "Built a contract-first integration layer connecting backend services with SAP S/4HANA using Java, Micronaut, OpenAPI, and Dynatrace.",
      challenge:
        "Enterprise apps needed reliable, standardized data exchange with SAP S/4HANA without brittle point-to-point glue code.",
      built:
        "RESTful Java & Micronaut services, OpenAPI contracts, data validation/routing pipelines, Azure DevOps CI/CD, and Dynatrace monitoring.",
      result:
        "Standardized cross-team API contracts and made distributed integration issues much faster to trace and resolve.",
      leadership:
        "Partnered across backend and consuming teams to align interfaces and tighten production observability.",
      technologies: [
        "Java",
        "Micronaut",
        "SAP S/4HANA",
        "OpenAPI",
        "Azure DevOps",
        "Dynatrace",
      ],
    },
    {
      id: "devsinc-senior",
      sequence: "03",
      status: "Promoted · 3 yrs",
      company: "Devsinc",
      role: "Senior Software Engineer → Software Engineer",
      period: "Jul 2023 — Jul 2026",
      location: "Lahore · Global Clients",
      domain: "Multi-Tenant SaaS · Applied AI · Cloud",
      summary:
        "Grew from Software Engineer to Senior while owning full-stack features, ~30% API speedups, GraphQL multi-tenant backends, and production LLM pipelines.",
      challenge:
        "Scaling international SaaS and marketplace products meant untangling slow queries, messy third-party syncs, and new AI workflows.",
      built:
        "Multi-tenant backends, GraphQL & REST APIs, FastAPI LLM analytics (OpenAI & Gemini), HubSpot/Beehiiv integrations, React design-system UI, and AWS/K8s/ArgoCD releases.",
      result:
        "Cut API response times by ~30%, shipped production AI reputation analytics, and led a full recruitment marketplace rebrand.",
      leadership:
        "Mentored junior engineers through reviews and pairing while running technical planning directly with global product teams.",
      technologies: [
        "Python",
        "FastAPI",
        "TypeScript",
        "Node.js",
        "Ruby on Rails",
        "React / Next.js",
        "GraphQL",
        "PostgreSQL",
        "AWS",
        "Docker & K8s",
        "ArgoCD",
      ],
    },
    {
      id: "technocares",
      sequence: "04",
      status: "Part-time",
      company: "TechnoCares",
      role: "Associate Software Engineer",
      period: "Mar 2023 — Apr 2023",
      location: "Lahore",
      domain: "Vehicle Marketplace · Full-Stack",
      summary:
        "Built modular React components and supported AngularJS & .NET/C# workflows for a vehicle listings and inspection marketplace.",
      challenge:
        "Modernize listing and inspection screens smoothly alongside an existing AngularJS and .NET codebase.",
      built:
        "Reusable React UI modules and end-to-end marketplace workflows for listings and vehicle inspections.",
      result:
        "Cleaner, faster buyer flows and steadier day-to-day frontend maintenance.",
      leadership:
        "Worked closely with backend engineers and QA to reproduce edge cases and ship tidy fixes.",
      technologies: ["React", "AngularJS", "C#", ".NET Core", "MySQL"],
    },
    {
      id: "gdsc-freelance",
      sequence: "05",
      status: "Early Days",
      company: "GDSC @ PUCIT & Independent",
      role: "Student Ambassador & Freelance Builder",
      period: "2020 — Mar 2023",
      location: "Campus & Remote",
      domain: "Community · End-to-End Delivery",
      summary:
        "Helped launch PUCIT's first-ever CodeFest with Google Developer Student Clubs while shipping 20+ full-stack apps for international clients.",
      challenge:
        "Turn rough early ideas into working products end-to-end while building an active student tech community.",
      built:
        "20+ full-stack web apps covering auth, APIs, databases, and deployments, plus campus tech events and competitions.",
      result:
        "Built a habit of owning the whole loop—from listening to users to keeping production running.",
      leadership:
        "Co-organized CodeFest logistics and mentored students getting into software engineering.",
      technologies: ["Node.js", "React", "Python", "PostgreSQL", "MongoDB"],
    },
  ],
  credentials: [
    {
      title: "Micro1 AI Engineer Certification",
      issuer: "micro1",
      date: "Mar 2026",
      badge: "AI",
      detail: "Hands-on certification in production AI engineering and LLM workflows.",
    },
    {
      title: "BS Computer Science",
      issuer: "University of the Punjab (PUCIT)",
      date: "2019 — 2023",
      badge: "Degree",
      detail: "Foundations in algorithms, databases, distributed systems, and software engineering.",
    },
    {
      title: "GDSC CodeFest",
      issuer: "Google Developer Student Clubs",
      date: "2022 — 2023",
      badge: "Community",
      detail: "Helped organize PUCIT's first CodeFest and competed in algorithmic problem-solving.",
    },
  ],
  projects: [
    {
      id: "01",
      title: "Employer Reputation Navigator",
      filterCategory: "AI & Agents" as Exclude<ProjectCategoryFilter, "All">,
      category: "Applied AI · LLM Pipeline",
      tagline: "Turning messy employer reviews into structured market intelligence.",
      description:
        "A serverless FastAPI pipeline that pulls unstructured reviews and CRM data, extracts themes with OpenAI & Gemini, and feeds Snowflake & Looker dashboards.",
      problem:
        "Analysts were drowning in unstructured feedback scattered across Glassdoor, Indeed, HubSpot, and Zuora.",
      architecture:
        "Python & FastAPI on AWS Lambda running OpenAI and Gemini extraction with strict schema checks before loading Snowflake.",
      decisions:
        "Split ingestion, model extraction, validation, and loading so any step can retry or evolve independently.",
      tradeoff:
        "AWS Lambda kept idle costs tiny, which meant designing carefully around timeouts and batch sizes.",
      impact:
        "Turned qualitative noise into repeatable, near-real-time vendor reputation metrics.",
      metrics: ["OpenAI + Gemini", "FastAPI on Lambda", "Snowflake → Looker"],
      stack: ["Python", "FastAPI", "AWS Lambda", "OpenAI", "Gemini", "Snowflake"],
      diagramNodes: ["Reviews & CRM", "FastAPI", "LLM + Validator", "Snowflake"],
    },
    {
      id: "02",
      title: "SAP S/4HANA Integration Layer",
      filterCategory: "Enterprise & Integrations" as Exclude<ProjectCategoryFilter, "All">,
      category: "Enterprise Integration",
      tagline: "Contract-first APIs bridging modern cloud services with SAP S/4HANA.",
      description:
        "Java & Micronaut middleware governed by OpenAPI specs to validate, transform, and route data cleanly between internal apps and SAP.",
      problem:
        "Point-to-point SAP integrations were brittle, undocumented, and painful to debug when payloads drifted.",
      architecture:
        "Lightweight Micronaut REST services with OpenAPI contracts, Azure DevOps CI/CD, and end-to-end Dynatrace tracing.",
      decisions:
        "Made OpenAPI the shared source of truth and isolated SAP payload quirks inside dedicated adapter services.",
      tradeoff:
        "Contract-first design added a short upfront review step, but saved hours of integration debugging later.",
      impact:
        "Cleaner cross-team collaboration, steadier SAP syncs, and clear production visibility in Dynatrace.",
      metrics: ["SAP S/4HANA", "OpenAPI Contracts", "Dynatrace APM"],
      stack: ["Java", "Micronaut", "SAP S/4HANA", "OpenAPI", "Azure DevOps", "Dynatrace"],
      diagramNodes: ["Internal Apps", "OpenAPI", "Micronaut", "SAP S/4HANA"],
    },
    {
      id: "03",
      title: "MapleHR",
      filterCategory: "Multi-Tenant SaaS" as Exclude<ProjectCategoryFilter, "All">,
      category: "Multi-Tenant SaaS",
      tagline: "Enterprise HR platform with strict tenant isolation, RBAC, and audit trails.",
      description:
        "Multi-tenant HR engine covering employee lifecycles, org charts, payroll syncs, leave/claims approvals, ticketing, and event-driven notifications.",
      problem:
        "Enterprises needed complex multi-level approval hierarchies without slow queries or tenant data leaks.",
      architecture:
        "Decoupled Node.js & Rails services over PostgreSQL and Redis with domain-level RBAC, audit logs, and React admin dashboards.",
      decisions:
        "Enforced tenant isolation in the core domain and pushed notifications to async workers so approvals stay snappy.",
      tradeoff:
        "Async notifications meant brief eventual consistency in feeds—a worthwhile trade for fast, reliable mutations.",
      impact:
        "Streamlined daily HR workflows with clear auditability and responsive admin tooling.",
      metrics: ["Multi-Tenant RBAC", "Audit Trails", "Async Workflows"],
      stack: ["Node.js", "Ruby on Rails", "React", "PostgreSQL", "Redis"],
      link: "https://maplehr.io",
      diagramNodes: ["React UI", "RBAC Layer", "Domain APIs", "Postgres + Events"],
    },
    {
      id: "04",
      title: "TrueCar",
      filterCategory: "Marketplaces" as Exclude<ProjectCategoryFilter, "All">,
      category: "Distributed Marketplace",
      tagline: "Real-time dealer pricing and local inventory at marketplace scale.",
      description:
        "High-traffic automotive marketplace pairing Next.js SSR with GraphQL resolvers over Ruby on Rails microservices, PostgreSQL, and Redis.",
      problem:
        "Car buyers expect fast, accurate local pricing even under heavy multi-tenant search traffic.",
      architecture:
        "Next.js frontend calling tailored GraphQL resolvers backed by Rails services, targeted Redis caching, and tuned Postgres queries.",
      decisions:
        "Shaped GraphQL payloads per view (~25% less over-fetching) and kept cache invalidation explicit on hot inventory.",
      tradeoff:
        "Explicit cache invalidation takes more care than blanket TTLs, but keeps dealership pricing trustworthy.",
      impact:
        "Faster local inventory searches and lighter database load across peak traffic.",
      metrics: ["~25% Less Over-Fetching", "Next.js SSR", "GraphQL + Redis"],
      stack: ["Next.js", "React", "GraphQL", "Ruby on Rails", "PostgreSQL", "Redis"],
      link: "https://truecar.com",
      diagramNodes: ["Next.js SSR", "GraphQL", "Rails Services", "Redis + Postgres"],
    },
    {
      id: "05",
      title: "Talivity",
      filterCategory: "Enterprise & Integrations" as Exclude<ProjectCategoryFilter, "All">,
      category: "CRM & Marketplace",
      tagline: "Unifying recruitment software discovery with HubSpot & Beehiiv sync.",
      description:
        "TypeScript & Node.js marketplace connecting vendor discovery, CRM data, and automated campaigns—plus a full UX rebrand.",
      problem:
        "Teams were juggling stale CRM lists, manual campaign exports, and an aging marketplace interface.",
      architecture:
        "React & TypeScript frontend over Node.js/Express, PostgreSQL, and isolated sync adapters for HubSpot and Beehiiv.",
      decisions:
        "Kept third-party APIs behind dedicated adapters so vendor quirks never leaked into core tables.",
      tradeoff:
        "Near-real-time background sync beat hard synchronous coupling—keeping the site up even when a vendor blips.",
      impact:
        "Removed manual campaign busywork and shipped a fresh UX without breaking live flows.",
      metrics: ["HubSpot + Beehiiv", "UX Rebrand", "Adapter Pattern"],
      stack: ["TypeScript", "Node.js", "React", "PostgreSQL", "HubSpot", "Beehiiv"],
      link: "https://www.talivity.com",
      diagramNodes: ["React UI", "Node.js Core", "Sync Adapters", "HubSpot & Beehiiv"],
    },
    {
      id: "06",
      title: "VU Custom",
      filterCategory: "Marketplaces" as Exclude<ProjectCategoryFilter, "All">,
      category: "Commerce & Automation",
      tagline: "Live 2D/3D product customization wired straight to fulfillment.",
      description:
        "Personalization platform turning interactive customer previews into clean, manufacturable order specs.",
      problem:
        "What buyers designed on screen often didn't match what factory teams could cleanly produce.",
      architecture:
        "React 2D/3D configurator paired with Ruby on Rails domain logic and automated fulfillment handoffs.",
      decisions:
        "Treated structured production specs—not the canvas—as the source of truth so every preview is buildable.",
      tradeoff:
        "Slightly constrained freeform visual options to guarantee accurate downstream manufacturing specs.",
      impact:
        "Cut manual back-and-forth between ecommerce checkout and production teams.",
      metrics: ["2D/3D Preview", "Deterministic Specs", "Order Automation"],
      stack: ["Ruby on Rails", "React", "PostgreSQL", "3D Preview", "Automation"],
      diagramNodes: ["2D/3D Studio", "Spec Check", "Rails Domain", "Fulfillment"],
    },
  ],
  dispatches: [
    {
      id: "multi-agent-scaling",
      badge: "AI Systems · LinkedIn",
      date: "Dec 2026",
      title: "Why More AI Agents Doesn't Automatically Mean Better Output",
      summary:
        "Takeaways from the Google Research / MIT scaling agents study: why unchecked parallel agents amplify errors 15x+, and why deterministic checks beat another LLM prompt.",
      takeaways: [
        "Check first: is the task actually parallelizable?",
        "Pair coordinators with deterministic validation gates",
        "Treat agent workflows like distributed systems",
      ],
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7537435900398612480/",
      external: true,
      cta: "Read on LinkedIn",
    },
    {
      id: "backpressure-production",
      badge: "Backend · LinkedIn",
      date: "Aug 2026",
      title: "Why Queues Alone Won't Save You: Backpressure in Production",
      summary:
        "If an API accepts 1,000 req/s and the DB handles 400, the extra 600 don't vanish—they pile up into outages. Practical notes on bounded queues, 429s, and backoff.",
      takeaways: [
        "Safe throughput equals your slowest essential dependency",
        "Bound queues early before memory spikes hit",
        "Shed load gracefully with HTTP 429 + backoff",
      ],
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7488659504818204672/",
      external: true,
      cta: "Read on LinkedIn",
    },
    {
      id: "engineering-notes-blog",
      badge: "Blog · /blog",
      date: "Ongoing",
      title: "Engineering Notes — Essays From Production",
      summary:
        "Longer writeups on shipping AI beyond prototypes, multi-tenant SaaS patterns, outbox reliability, and keeping backend systems calm under traffic.",
      takeaways: [
        "Practical patterns from real production systems",
        "Short enough to scan, concrete enough to reuse",
        "Written for builders, not buzzword bingo",
      ],
      href: "/blog",
      external: false,
      cta: "Browse all notes",
    },
  ],
  impact: [
    {
      value: "11s → 1.5s",
      label: "Page-load recovery",
      detail: "Profiling and query cleanup turned a sluggish screen into a snappy flow.",
    },
    {
      value: "~30%",
      label: "Faster APIs",
      detail: "SQL tuning and legacy refactoring across Node.js & Rails services.",
    },
    {
      value: "~25%",
      label: "Less over-fetching",
      detail: "Focused GraphQL contracts trimmed payloads and eased DB pressure.",
    },
    {
      value: "20+",
      label: "Products shipped",
      detail: "End-to-end delivery from discovery and architecture to production.",
    },
  ],
  principles: [
    {
      number: "01",
      title: "Keep it clear before making it clever.",
      body: "Good architecture should make sense to an on-call teammate at 2 AM without a secret handbook.",
    },
    {
      number: "02",
      title: "Treat AI as probabilistic, not magic.",
      body: "Reliable AI features pair models with deterministic checks, clear fallbacks, and real observability.",
    },
    {
      number: "03",
      title: "Stay close to the user and the problem.",
      body: "Whether debugging an AdMob partner setup or tuning Postgres, real context beats assumptions every time.",
    },
  ],
  architecture: [
    {
      id: "discovery",
      label: "Surface",
      purpose: "Fast UIs and clean SDK onboarding that make complex capabilities feel effortless.",
      technologies: ["React", "Next.js", "TypeScript", "Mobile SDKs"],
    },
    {
      id: "contracts",
      label: "Contracts",
      purpose: "Clear API boundaries and adapters for safe enterprise & partner integrations.",
      technologies: ["OpenAPI", "REST", "GraphQL", "SAP S/4HANA"],
    },
    {
      id: "intelligence",
      label: "Domain & AI",
      purpose: "Core services and LLM pipelines backed by deterministic validation and evals.",
      technologies: ["Python / FastAPI", "Node.js", "Rails", "Java", "OpenAI & Gemini"],
    },
    {
      id: "state",
      label: "State & Flow",
      purpose: "Solid schemas, multi-tenant RBAC, backpressure-safe queues, and explicit caching.",
      technologies: ["PostgreSQL", "Snowflake", "Redis", "Kafka"],
    },
    {
      id: "operations",
      label: "Cloud & Ops",
      purpose: "Repeatable GitOps releases and traces so production is always debuggable.",
      technologies: ["GCP", "AWS", "Azure DevOps", "Docker", "K8s", "ArgoCD", "Dynatrace"],
    },
  ],
} as const;

export type PortfolioProject = (typeof portfolio.projects)[number];
export type PortfolioExperience = (typeof portfolio.experience)[number];
